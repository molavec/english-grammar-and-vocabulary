import Client from 'ssh2-sftp-client';
import path from 'path';
import fs from 'fs';

const isDryRun = process.argv.includes('--dry-run');
const compareOnlySize = process.argv.includes('--compare-only-size') || process.argv.includes('--comparte-only-size');

async function listRemoteFilesRecursive(sftp, remoteDir, prefix = '') {
  const currentRemotePath = path.join(remoteDir, prefix).replace(/\\/g, '/');
  let list;
  try {
    list = await sftp.list(currentRemotePath);
  } catch (err) {
    // It is possible the directory does not exist, which is not an error in this context.
    if (err.code === 2) return [];
    throw err;
  }

  let fileList = [];

  for (const item of list) {
    if (item.name === '.' || item.name === '..') continue;

    const newPrefix = path.join(prefix, item.name).replace(/\\/g, '/');
    if (item.type === 'd') {
      const subFiles = await listRemoteFilesRecursive(sftp, remoteDir, newPrefix);
      fileList = fileList.concat(subFiles);
    } else if (item.type === '-') {
      fileList.push({ ...item, name: newPrefix });
    }
  }
  return fileList;
}

async function sync() {
  const sftp = new Client();
  const localDir = path.join(process.cwd(), '.output');
  const remoteDir = process.env.SFTP_REMOTE_PATH;

  console.log('🚀 Iniciando sincronización...');
  if (isDryRun) {
    console.log('💨 Ejecutando en modo dry-run. No se modificarán archivos.');
  }
  console.log('Local dir:', localDir);
  console.log('Remote dir:', remoteDir);
  console.log('SFTP_HOST:', process.env.SFTP_HOST);
  console.log('SFTP_PORT:', process.env.SFTP_PORT);
  console.log('SFTP_USER:', process.env.SFTP_USER);

  try {
    await sftp.connect({
      host: process.env.SFTP_HOST,
      port: process.env.SFTP_PORT || 22,
      username: process.env.SFTP_USER,
      password: process.env.SFTP_PASS,
      // debug: (msg) => {
      //   console.log(`[SFTP DEBUG] ${msg}`);
      // }
    });

    console.log('✅ Conexión SFTP exitosa.');

    if (isDryRun) {
      console.log('✅ Dry-run finalizado. La conexión fue exitosa.');
      return;
    }

    console.log('🔍 Escaneando archivos...');

    // 1. Obtener lista de archivos locales (recursivo)
    const localFiles = getAllFiles(localDir);

    // 2. Obtener lista de archivos remotos
    // Nota: uploadDir con la opción 'filter' o chequeo manual es más seguro
    // Aquí implementamos una lógica de comparación manual:

    let uploadedCount = 0;
    let deletedCount = 0;

    // Subida inteligente
    for (const localFile of localFiles) {
      const relativePath = path.relative(localDir, localFile);
      const remoteFilePath = path.join(remoteDir, relativePath).replace(/\\/g, '/');

      let shouldUpload = true;

      try {
        const remoteStat = await sftp.stat(remoteFilePath);
        const localStat = fs.statSync(localFile);

        // Comparación según el modo elegido
        console.log(`localFile - remoteFilePath: ${localFile} - ${remoteFilePath}`);
        console.log(`localStat.size - remoteStat.size: ${localStat.size} - ${remoteStat.size}`);
        console.log(`localStat.mtimeMs - remoteStat.mtimeMs: ${localStat.mtimeMs} - ${remoteStat.mtimeMs}`);

        const isSameSize = localStat.size === remoteStat.size;
        const isNotNewer = localStat.mtimeMs <= remoteStat.mtimeMs;

        const skipBySize = compareOnlySize && isSameSize;
        const skipByDefault = !compareOnlySize && isSameSize && isNotNewer;

        if (skipBySize || skipByDefault) {
          shouldUpload = false;
          console.log(`✨ No subido${compareOnlySize ? ' (solo tamaño)' : ''}. Archivo existente: ${relativePath}`);
        }
      } catch (e) {
        // Si no existe el archivo remoto, se captura el error y shouldUpload sigue true
      }

      if (shouldUpload) {
        const remoteFolder = path.dirname(remoteFilePath);
        await sftp.mkdir(remoteFolder, true); // Asegura que la carpeta existe
        await sftp.put(localFile, remoteFilePath);
        console.log(`⬆️ Subido: ${relativePath}`);
        uploadedCount++;
      }
    }

    // 3. Limpieza: Eliminar remotos que no están en local
    console.log('Limpiando archivos remotos...');
    const remoteFiles = await listRemoteFilesRecursive(sftp, remoteDir);
    for (const remoteFile of remoteFiles) {
      console.log(`comparando remoteFile: ${remoteFile.name}`);
      // remoteFile.name ahora es la ruta relativa desde remoteDir
      const relativePath = remoteFile.name;
      const fullRemotePath = path.join(remoteDir, relativePath).replace(/\\/g, '/');
      const localEquivalent = path.join(localDir, relativePath);

      if (!fs.existsSync(localEquivalent)) {
        if (remoteFile.type === '-') { // Es un archivo
          await sftp.delete(fullRemotePath);
          console.log(`🗑️ Eliminado del servidor: ${relativePath}`);
          deletedCount++;
        }
      }
    }

    console.log(`\n✅ Resumen: ${uploadedCount} subidos, ${deletedCount} eliminados.`);

  } catch (err) {
    console.error('❌ Error en la conexión o sincronización:', err.message);
    console.error('👉 Asegúrate de que las variables de entorno en tu archivo .env son correctas (SFTP_HOST, SFTP_USER, SFTP_PASS, SFTP_REMOTE_PATH).');
  } finally {
    if (sftp.client) {
      await sftp.end();
      console.log('🔌 Conexión SFTP cerrada.');
    }
  }
}

// Función auxiliar para listar archivos locales recursivamente
function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function (file) {
    if (fs.statSync(path.join(dirPath, file)).isDirectory()) {
      arrayOfFiles = getAllFiles(path.join(dirPath, file), arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });

  return arrayOfFiles;
}

sync();
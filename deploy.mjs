import Client from 'ssh2-sftp-client';
import path from 'path';
import fs from 'fs';

async function sync() {
  const sftp = new Client();
  const localDir = path.join(process.cwd(), '.output');
  const remoteDir = process.env.SFTP_REMOTE_PATH;

  console.log('🚀 Iniciando sincronización...');
  console.log('Local dir:', localDir);
  console.log('Remote dir:', remoteDir);
  console.log('SFTP_HOST:', process.env.SFTP_HOST);
  console.log('SFTP_PORT:', process.env.SFTP_PORT);
  console.log('SFTP_USER:', process.env.SFTP_USER);
  console.log('SFTP_PASS:', process.env.SFTP_PASS);

  try {
    await sftp.connect({
      host: process.env.SFTP_HOST,
      port: process.env.SFTP_PORT || 22,
      username: process.env.SFTP_USER,
      password: process.env.SFTP_PASS,
    });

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

        // Si el tamaño es igual y el local no es más nuevo, saltamos
        if (localStat.size === remoteStat.size && localStat.mtimeMs <= remoteStat.mtimeMs) {
          shouldUpload = false;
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
    const remoteFiles = await sftp.list(remoteDir, true); // Listado recursivo
    for (const remoteFile of remoteFiles) {
      // sftp.list devuelve objetos con 'name' y 'type'
      const fullRemotePath = path.join(remoteDir, remoteFile.name).replace(/\\/g, '/');
      const relativePath = remoteFile.name;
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
    console.error('❌ Error:', err.message);
  } finally {
    await sftp.end();
  }
}

// Función auxiliar para listar archivos locales recursivamente
function getAllFiles(dirPath, arrayOfFiles) {
  const files = fs.readdirSync(dirPath);
  arrayOfFiles = arrayOfFiles || [];

  files.forEach(function (file) {
    if (fs.statSync(dirPath + "/" + file).isDirectory()) {
      arrayOfFiles = getAllFiles(dirPath + "/" + file, arrayOfFiles);
    } else {
      arrayOfFiles.push(path.join(dirPath, "/", file));
    }
  });

  return arrayOfFiles;
}

sync();
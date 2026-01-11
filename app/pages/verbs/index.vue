<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Common Verbs" 
          description="List of 100+ common regular and irregular verbs with forms and translations." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Infinitive</th>
                <th class="px-6 py-4">Past</th>
                <th class="px-6 py-4">Participle</th>
                <th class="px-6 py-4">Español</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Accept</td>
              <td class="px-6 py-4">Accepted</td>
              <td class="px-6 py-4">Accepted</td>
              <td class="px-6 py-4">Aceptar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Accept Accepted Accepted" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Ask</td>
              <td class="px-6 py-4">Asked</td>
              <td class="px-6 py-4">Asked</td>
              <td class="px-6 py-4">Preguntar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Ask Asked Asked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Be</td>
              <td class="px-6 py-4">Was/Were</td>
              <td class="px-6 py-4">Been</td>
              <td class="px-6 py-4">Ser / Estar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Be Was/Were Been" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Become</td>
              <td class="px-6 py-4">Became</td>
              <td class="px-6 py-4">Become</td>
              <td class="px-6 py-4">Llegar a ser / Convertirse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Become Became Become" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Begin</td>
              <td class="px-6 py-4">Began</td>
              <td class="px-6 py-4">Begun</td>
              <td class="px-6 py-4">Empezar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Begin Began Begun" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Believe</td>
              <td class="px-6 py-4">Believed</td>
              <td class="px-6 py-4">Believed</td>
              <td class="px-6 py-4">Creer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Believe Believed Believed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Break</td>
              <td class="px-6 py-4">Broke</td>
              <td class="px-6 py-4">Broken</td>
              <td class="px-6 py-4">Romper</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Break Broke Broken" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Bring</td>
              <td class="px-6 py-4">Brought</td>
              <td class="px-6 py-4">Brought</td>
              <td class="px-6 py-4">Traer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Bring Brought Brought" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Build</td>
              <td class="px-6 py-4">Built</td>
              <td class="px-6 py-4">Built</td>
              <td class="px-6 py-4">Construir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Build Built Built" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Buy</td>
              <td class="px-6 py-4">Bought</td>
              <td class="px-6 py-4">Bought</td>
              <td class="px-6 py-4">Comprar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Buy Bought Bought" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Call</td>
              <td class="px-6 py-4">Called</td>
              <td class="px-6 py-4">Called</td>
              <td class="px-6 py-4">Llamar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Call Called Called" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Can</td>
              <td class="px-6 py-4">Could</td>
              <td class="px-6 py-4">Could</td>
              <td class="px-6 py-4">Poder</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Can Could Could" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Catch</td>
              <td class="px-6 py-4">Caught</td>
              <td class="px-6 py-4">Caught</td>
              <td class="px-6 py-4">Atrapar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Catch Caught Caught" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Change</td>
              <td class="px-6 py-4">Changed</td>
              <td class="px-6 py-4">Changed</td>
              <td class="px-6 py-4">Cambiar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Change Changed Changed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Choose</td>
              <td class="px-6 py-4">Chose</td>
              <td class="px-6 py-4">Chosen</td>
              <td class="px-6 py-4">Elegir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Choose Chose Chosen" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Clean</td>
              <td class="px-6 py-4">Cleaned</td>
              <td class="px-6 py-4">Cleaned</td>
              <td class="px-6 py-4">Limpiar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Clean Cleaned Cleaned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Close</td>
              <td class="px-6 py-4">Closed</td>
              <td class="px-6 py-4">Closed</td>
              <td class="px-6 py-4">Cerrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Close Closed Closed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Come</td>
              <td class="px-6 py-4">Came</td>
              <td class="px-6 py-4">Come</td>
              <td class="px-6 py-4">Venir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Come Came Come" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Cook</td>
              <td class="px-6 py-4">Cooked</td>
              <td class="px-6 py-4">Cooked</td>
              <td class="px-6 py-4">Cocinar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Cook Cooked Cooked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Copy</td>
              <td class="px-6 py-4">Copied</td>
              <td class="px-6 py-4">Copied</td>
              <td class="px-6 py-4">Copiar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Copy Copied Copied" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Cut</td>
              <td class="px-6 py-4">Cut</td>
              <td class="px-6 py-4">Cut</td>
              <td class="px-6 py-4">Cortar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Cut Cut Cut" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Cry</td>
              <td class="px-6 py-4">Cried</td>
              <td class="px-6 py-4">Cried</td>
              <td class="px-6 py-4">Llorar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Cry Cried Cried" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Dance</td>
              <td class="px-6 py-4">Danced</td>
              <td class="px-6 py-4">Danced</td>
              <td class="px-6 py-4">Bailar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Dance Danced Danced" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Decide</td>
              <td class="px-6 py-4">Decided</td>
              <td class="px-6 py-4">Decided</td>
              <td class="px-6 py-4">Decidir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Decide Decided Decided" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Do</td>
              <td class="px-6 py-4">Did</td>
              <td class="px-6 py-4">Done</td>
              <td class="px-6 py-4">Hacer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Do Did Done" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Draw</td>
              <td class="px-6 py-4">Drew</td>
              <td class="px-6 py-4">Drawn</td>
              <td class="px-6 py-4">Dibujar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Draw Drew Drawn" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Drink</td>
              <td class="px-6 py-4">Drank</td>
              <td class="px-6 py-4">Drunk</td>
              <td class="px-6 py-4">Beber</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Drink Drank Drunk" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Drive</td>
              <td class="px-6 py-4">Drove</td>
              <td class="px-6 py-4">Driven</td>
              <td class="px-6 py-4">Conducir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Drive Drove Driven" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Eat</td>
              <td class="px-6 py-4">Ate</td>
              <td class="px-6 py-4">Eaten</td>
              <td class="px-6 py-4">Comer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Eat Ate Eaten" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Explain</td>
              <td class="px-6 py-4">Explained</td>
              <td class="px-6 py-4">Explained</td>
              <td class="px-6 py-4">Explicar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Explain Explained Explained" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Fall</td>
              <td class="px-6 py-4">Fell</td>
              <td class="px-6 py-4">Fallen</td>
              <td class="px-6 py-4">Caer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Fall Fell Fallen" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Feel</td>
              <td class="px-6 py-4">Felt</td>
              <td class="px-6 py-4">Felt</td>
              <td class="px-6 py-4">Sentir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Feel Felt Felt" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Find</td>
              <td class="px-6 py-4">Found</td>
              <td class="px-6 py-4">Found</td>
              <td class="px-6 py-4">Encontrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Find Found Found" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Finish</td>
              <td class="px-6 py-4">Finished</td>
              <td class="px-6 py-4">Finished</td>
              <td class="px-6 py-4">Terminar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Finish Finished Finished" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Fly</td>
              <td class="px-6 py-4">Flew</td>
              <td class="px-6 py-4">Flown</td>
              <td class="px-6 py-4">Volar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Fly Flew Flown" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Forget</td>
              <td class="px-6 py-4">Forgot</td>
              <td class="px-6 py-4">Forgotten</td>
              <td class="px-6 py-4">Olvidar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Forget Forgot Forgotten" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Get</td>
              <td class="px-6 py-4">Got</td>
              <td class="px-6 py-4">Got/Gotten</td>
              <td class="px-6 py-4">Obtener / Conseguir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Get Got Got/Gotten" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Give</td>
              <td class="px-6 py-4">Gave</td>
              <td class="px-6 py-4">Given</td>
              <td class="px-6 py-4">Dar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Give Gave Given" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Go</td>
              <td class="px-6 py-4">Went</td>
              <td class="px-6 py-4">Gone</td>
              <td class="px-6 py-4">Ir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Go Went Gone" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Grow</td>
              <td class="px-6 py-4">Grew</td>
              <td class="px-6 py-4">Grown</td>
              <td class="px-6 py-4">Crecer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Grow Grew Grown" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Happen</td>
              <td class="px-6 py-4">Happened</td>
              <td class="px-6 py-4">Happened</td>
              <td class="px-6 py-4">Suceder / Ocurrir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Happen Happened Happened" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Have</td>
              <td class="px-6 py-4">Had</td>
              <td class="px-6 py-4">Had</td>
              <td class="px-6 py-4">Tener / Haber</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Have Had Had" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Hear</td>
              <td class="px-6 py-4">Heard</td>
              <td class="px-6 py-4">Heard</td>
              <td class="px-6 py-4">Oír</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Hear Heard Heard" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Help</td>
              <td class="px-6 py-4">Helped</td>
              <td class="px-6 py-4">Helped</td>
              <td class="px-6 py-4">Ayudar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Help Helped Helped" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Hold</td>
              <td class="px-6 py-4">Held</td>
              <td class="px-6 py-4">Held</td>
              <td class="px-6 py-4">Sostener</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Hold Held Held" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Hope</td>
              <td class="px-6 py-4">Hoped</td>
              <td class="px-6 py-4">Hoped</td>
              <td class="px-6 py-4">Esperar (esperanza)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Hope Hoped Hoped" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Hurt</td>
              <td class="px-6 py-4">Hurt</td>
              <td class="px-6 py-4">Hurt</td>
              <td class="px-6 py-4">Herir / Doler</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Hurt Hurt Hurt" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Keep</td>
              <td class="px-6 py-4">Kept</td>
              <td class="px-6 py-4">Kept</td>
              <td class="px-6 py-4">Guardar / Mantener</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Keep Kept Kept" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Know</td>
              <td class="px-6 py-4">Knew</td>
              <td class="px-6 py-4">Known</td>
              <td class="px-6 py-4">Saber / Conocer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Know Knew Known" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Learn</td>
              <td class="px-6 py-4">Learned</td>
              <td class="px-6 py-4">Learned</td>
              <td class="px-6 py-4">Aprender</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Learn Learned Learned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Leave</td>
              <td class="px-6 py-4">Left</td>
              <td class="px-6 py-4">Left</td>
              <td class="px-6 py-4">Dejar / Irse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Leave Left Left" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Like</td>
              <td class="px-6 py-4">Liked</td>
              <td class="px-6 py-4">Liked</td>
              <td class="px-6 py-4">Gustar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Like Liked Liked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Listen</td>
              <td class="px-6 py-4">Listened</td>
              <td class="px-6 py-4">Listened</td>
              <td class="px-6 py-4">Escuchar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Listen Listened Listened" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Live</td>
              <td class="px-6 py-4">Lived</td>
              <td class="px-6 py-4">Lived</td>
              <td class="px-6 py-4">Vivir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Live Lived Lived" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Look</td>
              <td class="px-6 py-4">Looked</td>
              <td class="px-6 py-4">Looked</td>
              <td class="px-6 py-4">Mirar / Parecer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Look Looked Looked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Lose</td>
              <td class="px-6 py-4">Lost</td>
              <td class="px-6 py-4">Lost</td>
              <td class="px-6 py-4">Perder</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Lose Lost Lost" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Love</td>
              <td class="px-6 py-4">Loved</td>
              <td class="px-6 py-4">Loved</td>
              <td class="px-6 py-4">Amar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Love Loved Loved" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Make</td>
              <td class="px-6 py-4">Made</td>
              <td class="px-6 py-4">Made</td>
              <td class="px-6 py-4">Hacer (fabricar)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Make Made Made" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Mean</td>
              <td class="px-6 py-4">Meant</td>
              <td class="px-6 py-4">Meant</td>
              <td class="px-6 py-4">Significar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Mean Meant Meant" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Meet</td>
              <td class="px-6 py-4">Met</td>
              <td class="px-6 py-4">Met</td>
              <td class="px-6 py-4">Conocer / Encontrarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Meet Met Met" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Move</td>
              <td class="px-6 py-4">Moved</td>
              <td class="px-6 py-4">Moved</td>
              <td class="px-6 py-4">Mover / Mudarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Move Moved Moved" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Need</td>
              <td class="px-6 py-4">Needed</td>
              <td class="px-6 py-4">Needed</td>
              <td class="px-6 py-4">Necesitar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Need Needed Needed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Open</td>
              <td class="px-6 py-4">Opened</td>
              <td class="px-6 py-4">Opened</td>
              <td class="px-6 py-4">Abrir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Open Opened Opened" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Pay</td>
              <td class="px-6 py-4">Paid</td>
              <td class="px-6 py-4">Paid</td>
              <td class="px-6 py-4">Pagar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Pay Paid Paid" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Play</td>
              <td class="px-6 py-4">Played</td>
              <td class="px-6 py-4">Played</td>
              <td class="px-6 py-4">Jugar / Tocar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Play Played Played" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Put</td>
              <td class="px-6 py-4">Put</td>
              <td class="px-6 py-4">Put</td>
              <td class="px-6 py-4">Poner</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Put Put Put" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Read</td>
              <td class="px-6 py-4">Read</td>
              <td class="px-6 py-4">Read</td>
              <td class="px-6 py-4">Leer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Read Read Read" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Remember</td>
              <td class="px-6 py-4">Remembered</td>
              <td class="px-6 py-4">Remembered</td>
              <td class="px-6 py-4">Recordar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Remember Remembered Remembered" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Return</td>
              <td class="px-6 py-4">Returned</td>
              <td class="px-6 py-4">Returned</td>
              <td class="px-6 py-4">Volver / Devolver</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Return Returned Returned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Run</td>
              <td class="px-6 py-4">Ran</td>
              <td class="px-6 py-4">Run</td>
              <td class="px-6 py-4">Correr</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Run Ran Run" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Say</td>
              <td class="px-6 py-4">Said</td>
              <td class="px-6 py-4">Said</td>
              <td class="px-6 py-4">Decir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Say Said Said" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">See</td>
              <td class="px-6 py-4">Saw</td>
              <td class="px-6 py-4">Seen</td>
              <td class="px-6 py-4">Ver</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="See Saw Seen" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Sell</td>
              <td class="px-6 py-4">Sold</td>
              <td class="px-6 py-4">Sold</td>
              <td class="px-6 py-4">Vender</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Sell Sold Sold" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Send</td>
              <td class="px-6 py-4">Sent</td>
              <td class="px-6 py-4">Sent</td>
              <td class="px-6 py-4">Enviar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Send Sent Sent" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Show</td>
              <td class="px-6 py-4">Showed</td>
              <td class="px-6 py-4">Shown</td>
              <td class="px-6 py-4">Mostrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Show Showed Shown" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Sing</td>
              <td class="px-6 py-4">Sang</td>
              <td class="px-6 py-4">Sung</td>
              <td class="px-6 py-4">Cantar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Sing Sang Sung" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Sit</td>
              <td class="px-6 py-4">Sat</td>
              <td class="px-6 py-4">Sat</td>
              <td class="px-6 py-4">Sentarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Sit Sat Sat" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Sleep</td>
              <td class="px-6 py-4">Slept</td>
              <td class="px-6 py-4">Slept</td>
              <td class="px-6 py-4">Dormir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Sleep Slept Slept" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Speak</td>
              <td class="px-6 py-4">Spoke</td>
              <td class="px-6 py-4">Spoken</td>
              <td class="px-6 py-4">Hablar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Speak Spoke Spoken" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Spend</td>
              <td class="px-6 py-4">Spent</td>
              <td class="px-6 py-4">Spent</td>
              <td class="px-6 py-4">Gastar / Pasar tiempo</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Spend Spent Spent" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Stand</td>
              <td class="px-6 py-4">Stood</td>
              <td class="px-6 py-4">Stood</td>
              <td class="px-6 py-4">Estar de pie</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Stand Stood Stood" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Start</td>
              <td class="px-6 py-4">Started</td>
              <td class="px-6 py-4">Started</td>
              <td class="px-6 py-4">Empezar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Start Started Started" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Stop</td>
              <td class="px-6 py-4">Stopped</td>
              <td class="px-6 py-4">Stopped</td>
              <td class="px-6 py-4">Parar / Detener</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Stop Stopped Stopped" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Study</td>
              <td class="px-6 py-4">Studied</td>
              <td class="px-6 py-4">Studied</td>
              <td class="px-6 py-4">Estudiar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Study Studied Studied" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Take</td>
              <td class="px-6 py-4">Took</td>
              <td class="px-6 py-4">Taken</td>
              <td class="px-6 py-4">Tomar / Llevar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Take Took Taken" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Talk</td>
              <td class="px-6 py-4">Talked</td>
              <td class="px-6 py-4">Talked</td>
              <td class="px-6 py-4">Hablar / Conversar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Talk Talked Talked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Teach</td>
              <td class="px-6 py-4">Taught</td>
              <td class="px-6 py-4">Taught</td>
              <td class="px-6 py-4">Enseñar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Teach Taught Taught" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Tell</td>
              <td class="px-6 py-4">Told</td>
              <td class="px-6 py-4">Told</td>
              <td class="px-6 py-4">Decir / Contar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Tell Told Told" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Think</td>
              <td class="px-6 py-4">Thought</td>
              <td class="px-6 py-4">Thought</td>
              <td class="px-6 py-4">Pensar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Think Thought Thought" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Touch</td>
              <td class="px-6 py-4">Touched</td>
              <td class="px-6 py-4">Touched</td>
              <td class="px-6 py-4">Tocar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Touch Touched Touched" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Travel</td>
              <td class="px-6 py-4">Traveled</td>
              <td class="px-6 py-4">Traveled</td>
              <td class="px-6 py-4">Viajar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Travel Traveled Traveled" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Try</td>
              <td class="px-6 py-4">Tried</td>
              <td class="px-6 py-4">Tried</td>
              <td class="px-6 py-4">Intentar / Probar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Try Tried Tried" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Understand</td>
              <td class="px-6 py-4">Understood</td>
              <td class="px-6 py-4">Understood</td>
              <td class="px-6 py-4">Entender</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Understand Understood Understood" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Use</td>
              <td class="px-6 py-4">Used</td>
              <td class="px-6 py-4">Used</td>
              <td class="px-6 py-4">Usar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Use Used Used" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Wait</td>
              <td class="px-6 py-4">Waited</td>
              <td class="px-6 py-4">Waited</td>
              <td class="px-6 py-4">Esperar (tiempo)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Wait Waited Waited" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Walk</td>
              <td class="px-6 py-4">Walked</td>
              <td class="px-6 py-4">Walked</td>
              <td class="px-6 py-4">Caminar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Walk Walked Walked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Want</td>
              <td class="px-6 py-4">Wanted</td>
              <td class="px-6 py-4">Wanted</td>
              <td class="px-6 py-4">Querer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Want Wanted Wanted" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Watch</td>
              <td class="px-6 py-4">Watched</td>
              <td class="px-6 py-4">Watched</td>
              <td class="px-6 py-4">Mirar / Observar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Watch Watched Watched" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Win</td>
              <td class="px-6 py-4">Won</td>
              <td class="px-6 py-4">Won</td>
              <td class="px-6 py-4">Ganar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Win Won Won" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Work</td>
              <td class="px-6 py-4">Worked</td>
              <td class="px-6 py-4">Worked</td>
              <td class="px-6 py-4">Trabajar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Work Worked Worked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Write</td>
              <td class="px-6 py-4">Wrote</td>
              <td class="px-6 py-4">Written</td>
              <td class="px-6 py-4">Escribir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Write Wrote Written" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Worry</td>
              <td class="px-6 py-4">Worried</td>
              <td class="px-6 py-4">Worried</td>
              <td class="px-6 py-4">Preocuparse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Worry Worried Worried" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Wonder</td>
              <td class="px-6 py-4">Wondered</td>
              <td class="px-6 py-4">Wondered</td>
              <td class="px-6 py-4">Maravillarse / Preguntarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Wonder Wondered Wondered" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Wish</td>
              <td class="px-6 py-4">Wished</td>
              <td class="px-6 py-4">Wished</td>
              <td class="px-6 py-4">Desear</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Wish Wished Wished" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Wear</td>
              <td class="px-6 py-4">Wore</td>
              <td class="px-6 py-4">Worn</td>
              <td class="px-6 py-4">Llevar puesto / Usar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Wear Wore Worn" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Wake</td>
              <td class="px-6 py-4">Woke</td>
              <td class="px-6 py-4">Woken</td>
              <td class="px-6 py-4">Despertar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Wake Woke Woken" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Visit</td>
              <td class="px-6 py-4">Visited</td>
              <td class="px-6 py-4">Visited</td>
              <td class="px-6 py-4">Visitar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Visit Visited Visited" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Turn</td>
              <td class="px-6 py-4">Turned</td>
              <td class="px-6 py-4">Turned</td>
              <td class="px-6 py-4">Girar / Volverse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Turn Turned Turned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Throw</td>
              <td class="px-6 py-4">Threw</td>
              <td class="px-6 py-4">Thrown</td>
              <td class="px-6 py-4">Lanzar / Tirar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Throw Threw Thrown" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Swim</td>
              <td class="px-6 py-4">Swam</td>
              <td class="px-6 py-4">Swum</td>
              <td class="px-6 py-4">Nadar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Swim Swam Swum" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Suggest</td>
              <td class="px-6 py-4">Suggested</td>
              <td class="px-6 py-4">Suggested</td>
              <td class="px-6 py-4">Sugerir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Suggest Suggested Suggested" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Succeed</td>
              <td class="px-6 py-4">Succeeded</td>
              <td class="px-6 py-4">Succeeded</td>
              <td class="px-6 py-4">Tener éxito</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Succeed Succeeded Succeeded" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Smile</td>
              <td class="px-6 py-4">Smiled</td>
              <td class="px-6 py-4">Smiled</td>
              <td class="px-6 py-4">Sonreír</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Smile Smiled Smiled" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Smell</td>
              <td class="px-6 py-4">Smelt/Smelled</td>
              <td class="px-6 py-4">Smelt/Smelled</td>
              <td class="px-6 py-4">Oler</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Smell Smelt/Smelled Smelt/Smelled" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Shut</td>
              <td class="px-6 py-4">Shut</td>
              <td class="px-6 py-4">Shut</td>
              <td class="px-6 py-4">Cerrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Shut Shut Shut" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Share</td>
              <td class="px-6 py-4">Shared</td>
              <td class="px-6 py-4">Shared</td>
              <td class="px-6 py-4">Compartir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Share Shared Shared" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Shake</td>
              <td class="px-6 py-4">Shook</td>
              <td class="px-6 py-4">Shaken</td>
              <td class="px-6 py-4">Sacudir / Agitar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Shake Shook Shaken" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Set</td>
              <td class="px-6 py-4">Set</td>
              <td class="px-6 py-4">Set</td>
              <td class="px-6 py-4">Poner / Colocar (ajustar)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Set Set Set" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Seem</td>
              <td class="px-6 py-4">Seemed</td>
              <td class="px-6 py-4">Seemed</td>
              <td class="px-6 py-4">Parecer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Seem Seemed Seemed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Search</td>
              <td class="px-6 py-4">Searched</td>
              <td class="px-6 py-4">Searched</td>
              <td class="px-6 py-4">Buscar (investigar)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Search Searched Searched" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Save</td>
              <td class="px-6 py-4">Saved</td>
              <td class="px-6 py-4">Saved</td>
              <td class="px-6 py-4">Salvar / Guardar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Save Saved Saved" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Rise</td>
              <td class="px-6 py-4">Rose</td>
              <td class="px-6 py-4">Risen</td>
              <td class="px-6 py-4">Subir / Levantarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Rise Rose Risen" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Ring</td>
              <td class="px-6 py-4">Rang</td>
              <td class="px-6 py-4">Rung</td>
              <td class="px-6 py-4">Sonar (teléfono, timbre)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Ring Rang Rung" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Ride</td>
              <td class="px-6 py-4">Rode</td>
              <td class="px-6 py-4">Ridden</td>
              <td class="px-6 py-4">Montar (bicicleta, caballo)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Ride Rode Ridden" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Rest</td>
              <td class="px-6 py-4">Rested</td>
              <td class="px-6 py-4">Rested</td>
              <td class="px-6 py-4">Descansar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Rest Rested Rested" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Reply</td>
              <td class="px-6 py-4">Replied</td>
              <td class="px-6 py-4">Replied</td>
              <td class="px-6 py-4">Responder</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Reply Replied Replied" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Repair</td>
              <td class="px-6 py-4">Repaired</td>
              <td class="px-6 py-4">Repaired</td>
              <td class="px-6 py-4">Reparar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Repair Repaired Repaired" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Remove</td>
              <td class="px-6 py-4">Removed</td>
              <td class="px-6 py-4">Removed</td>
              <td class="px-6 py-4">Quitar / Eliminar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Remove Removed Removed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Relax</td>
              <td class="px-6 py-4">Relaxed</td>
              <td class="px-6 py-4">Relaxed</td>
              <td class="px-6 py-4">Relajarse</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Relax Relaxed Relaxed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Refuse</td>
              <td class="px-6 py-4">Refused</td>
              <td class="px-6 py-4">Refused</td>
              <td class="px-6 py-4">Rechazar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Refuse Refused Refused" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Receive</td>
              <td class="px-6 py-4">Received</td>
              <td class="px-6 py-4">Received</td>
              <td class="px-6 py-4">Recibir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Receive Received Received" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Reach</td>
              <td class="px-6 py-4">Reached</td>
              <td class="px-6 py-4">Reached</td>
              <td class="px-6 py-4">Alcanzar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Reach Reached Reached" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Rain</td>
              <td class="px-6 py-4">Rained</td>
              <td class="px-6 py-4">Rained</td>
              <td class="px-6 py-4">Llover</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Rain Rained Rained" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Push</td>
              <td class="px-6 py-4">Pushed</td>
              <td class="px-6 py-4">Pushed</td>
              <td class="px-6 py-4">Empujar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Push Pushed Pushed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Pull</td>
              <td class="px-6 py-4">Pulled</td>
              <td class="px-6 py-4">Pulled</td>
              <td class="px-6 py-4">Tirar (de algo)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Pull Pulled Pulled" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Prove</td>
              <td class="px-6 py-4">Proved</td>
              <td class="px-6 py-4">Proven/Proved</td>
              <td class="px-6 py-4">Probar / Demostrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Prove Proved Proven/Proved" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Protect</td>
              <td class="px-6 py-4">Protected</td>
              <td class="px-6 py-4">Protected</td>
              <td class="px-6 py-4">Proteger</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Protect Protected Protected" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Promise</td>
              <td class="px-6 py-4">Promised</td>
              <td class="px-6 py-4">Promised</td>
              <td class="px-6 py-4">Prometer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Promise Promised Promised" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Produce</td>
              <td class="px-6 py-4">Produced</td>
              <td class="px-6 py-4">Produced</td>
              <td class="px-6 py-4">Producir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Produce Produced Produced" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Prepare</td>
              <td class="px-6 py-4">Prepared</td>
              <td class="px-6 py-4">Prepared</td>
              <td class="px-6 py-4">Preparar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Prepare Prepared Prepared" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Prefer</td>
              <td class="px-6 py-4">Preferred</td>
              <td class="px-6 py-4">Preferred</td>
              <td class="px-6 py-4">Preferir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Prefer Preferred Preferred" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Practice</td>
              <td class="px-6 py-4">Practiced</td>
              <td class="px-6 py-4">Practiced</td>
              <td class="px-6 py-4">Practicar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Practice Practiced Practiced" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Point</td>
              <td class="px-6 py-4">Pointed</td>
              <td class="px-6 py-4">Pointed</td>
              <td class="px-6 py-4">Señalar / Apuntar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Point Pointed Pointed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Plan</td>
              <td class="px-6 py-4">Planned</td>
              <td class="px-6 py-4">Planned</td>
              <td class="px-6 py-4">Planear</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Plan Planned Planned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Pick</td>
              <td class="px-6 py-4">Picked</td>
              <td class="px-6 py-4">Picked</td>
              <td class="px-6 py-4">Recoger / Elegir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Pick Picked Picked" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Phone</td>
              <td class="px-6 py-4">Phoned</td>
              <td class="px-6 py-4">Phoned</td>
              <td class="px-6 py-4">Telefonear</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Phone Phoned Phoned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Pass</td>
              <td class="px-6 py-4">Passed</td>
              <td class="px-6 py-4">Passed</td>
              <td class="px-6 py-4">Pasar / Aprobar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Pass Passed Passed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Paint</td>
              <td class="px-6 py-4">Painted</td>
              <td class="px-6 py-4">Painted</td>
              <td class="px-6 py-4">Pintar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Paint Painted Painted" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Own</td>
              <td class="px-6 py-4">Owned</td>
              <td class="px-6 py-4">Owned</td>
              <td class="px-6 py-4">Poseer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Own Owned Owned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Offer</td>
              <td class="px-6 py-4">Offered</td>
              <td class="px-6 py-4">Offered</td>
              <td class="px-6 py-4">Ofrecer</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Offer Offered Offered" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Notice</td>
              <td class="px-6 py-4">Noticed</td>
              <td class="px-6 py-4">Noticed</td>
              <td class="px-6 py-4">Notar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Notice Noticed Noticed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Name</td>
              <td class="px-6 py-4">Named</td>
              <td class="px-6 py-4">Named</td>
              <td class="px-6 py-4">Nombrar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Name Named Named" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Miss</td>
              <td class="px-6 py-4">Missed</td>
              <td class="px-6 py-4">Missed</td>
              <td class="px-6 py-4">Extrañar / Perder (un tren)</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Miss Missed Missed" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Mind</td>
              <td class="px-6 py-4">Minded</td>
              <td class="px-6 py-4">Minded</td>
              <td class="px-6 py-4">Importar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Mind Minded Minded" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Mention</td>
              <td class="px-6 py-4">Mentioned</td>
              <td class="px-6 py-4">Mentioned</td>
              <td class="px-6 py-4">Mencionar</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Mention Mentioned Mentioned" />
              </td>
            </tr>
            <tr class="hover:bg-slate-50 transition-colors">
              <td class="px-6 py-4 font-medium text-slate-900">Measure</td>
              <td class="px-6 py-4">Measured</td>
              <td class="px-6 py-4">Measured</td>
              <td class="px-6 py-4">Medir</td>
              <td class="px-6 py-4 text-center">
                <TranslateIcon translateText="Measure Measured Measured" />
              </td>
            </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

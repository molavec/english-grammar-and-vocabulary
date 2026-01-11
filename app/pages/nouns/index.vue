<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Common Nouns" 
          description="List of common English nouns with translations and synonyms." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Noun</th>
                <th class="px-6 py-4">Traducción</th>
                <th class="px-6 py-4">Synonyms</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <!-- Example Entry -->
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">Time</td>
                <td class="px-6 py-4">Tiempo</td>
                <td class="px-6 py-4 italic">Period, Duration, Moment</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon translateText="Time" />
                </td>
              </tr>
              <!-- Example Entry -->
              <tr class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">Way</td>
                <td class="px-6 py-4">Camino / Manera</td>
                <td class="px-6 py-4 italic">Path, Method, Route</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon translateText="Way" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

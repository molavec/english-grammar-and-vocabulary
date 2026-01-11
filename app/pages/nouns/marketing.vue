
<script setup lang="ts">
import { nouns } from './marketing_data.js'
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Marketing Nouns" 
          description="List of English nouns related to marketing with translations and synonyms." 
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
                <th class="px-6 py-4">Example</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <!-- Example Entry -->
              <tr v-for="noun in nouns" :key="noun.english" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ noun.english }}</td>
                <td class="px-6 py-4">{{ noun.spanish }}</td>
                <td class="px-6 py-4 italic">{{ noun.synonyms }}</td>
                <td class="px-6 py-4">{{ noun.example }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${noun.english}. ${noun.example}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

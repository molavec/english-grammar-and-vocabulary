<script setup lang="ts">
import { adverbs } from './data/commons.js'

useSeoMeta({
  title: 'Common Adverbs',
  description: 'List of common English adverbs with translations, synonyms and examples.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Common Adverbs" 
          description="List of common English adverbs with translations, synonyms and examples." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Adverb</th>
                <th class="px-6 py-4">Traducción</th>
                <th class="px-6 py-4">Synonyms</th>
                <th class="px-6 py-4">Example</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="adv in adverbs" :key="adv.english" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ adv.english }}</td>
                <td class="px-6 py-4">{{ adv.spanish }}</td>
                <td class="px-6 py-4 italic text-slate-500">{{ adv.synonyms }}</td>
                <td class="px-6 py-4">{{ adv.example }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${adv.english}. ${adv.example}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { conjunctions } from './data/commons.js'

useSeoMeta({
  title: 'Common Conjunctions',
  description: 'List of common English conjunctions with translations, synonyms and examples.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Common Conjunctions" 
          description="List of common English conjunctions with translations, synonyms and examples." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="bg-white rounded-xl shadow-md overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Conjunction</th>
                <th class="px-6 py-4">Traducción</th>
                <th class="px-6 py-4">Synonyms / Notes</th>
                <th class="px-6 py-4">Example</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="conj in conjunctions" :key="conj.english" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ conj.english }}</td>
                <td class="px-6 py-4">{{ conj.spanish }}</td>
                <td class="px-6 py-4 italic text-slate-500">{{ conj.synonyms }}</td>
                <td class="px-6 py-4">{{ conj.example }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${conj.english}. ${conj.example}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

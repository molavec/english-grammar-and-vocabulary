<script setup lang="ts">
import { verbs } from './verbs.js'

useSeoMeta({
  title: 'Common Verbs',
  description: 'List of 100+ common regular and irregular verbs with forms and translations.'
})
</script>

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
              <tr v-for="verb in verbs" :key="verb.infinitive" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ verb.infinitive }}</td>
                <td class="px-6 py-4">{{ verb.past }}</td>
                <td class="px-6 py-4">{{ verb.participle }}</td>
                <td class="px-6 py-4">{{ verb.spanish }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${verb.infinitive} ${verb.past} ${verb.participle}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { infinitiveData } from './data/infinitive-examples'

const categories = Object.keys(infinitiveData)
const forms = ['Affirmative', 'Negative', 'Yes/No Questions', 'Question Words']

useSeoMeta({
  title: 'Infinitive Examples in All Tenses',
  description: 'A comprehensive guide to using the infinitive (to + verb) across different English tenses.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-6xl mx-auto">
      <header class="mb-12">
        <PageTitle 
          title="Infinitive Examples in All Tenses" 
          description="A comprehensive guide to using the infinitive (to + verb) across different English tenses." 
        />
        <div class="flex flex-wrap justify-between items-center gap-4 mt-6">
          <NuxtLink to="/" class="text-blue-600 hover:underline inline-flex items-center gap-2 font-medium">
            <span>&larr;</span> Back to Home
          </NuxtLink>
          <nav class="flex gap-4">
            <a v-for="cat in categories" :key="cat" :href="`#${cat.replace(/\s+/g, '-').toLowerCase()}`" 
               class="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-semibold shadow-sm hover:border-blue-500 hover:text-blue-600 transition-all">
              {{ cat }}
            </a>
          </nav>
        </div>
      </header>

      <StructureKey />

      <main class="mt-12 space-y-20">
        <section v-for="cat in categories" :key="cat" :id="cat.replace(/\s+/g, '-').toLowerCase()" class="scroll-mt-10">
          <div class="flex items-center gap-4 mb-8">
            <h2 :class="['text-3xl font-black flex items-center gap-3', getCategoryClasses(cat).text]">
              <span :class="['w-12 h-12 flex items-center justify-center rounded-2xl text-white shadow-lg', `${getCategoryClasses(cat).bg}`]">
                {{ categories.indexOf(cat) + 1 }}
              </span>
              {{ cat }}
            </h2>
            <div class="h-px bg-slate-200 flex-grow"></div>
          </div>

          <div class="space-y-12">
            <div v-for="(tenseData, tenseName) in infinitiveData[cat]" :key="tenseName" class="print-page-break">
              <h3 class="text-xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-100 inline-block">
                {{ tenseName }}
              </h3>
              
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <BlockContainer v-for="form in forms" 
                  :key="form" 
                  :border-color="getCategoryClasses(cat).border">
                  <h4 class="font-bold text-slate-500 uppercase tracking-widest text-xs mb-4 flex items-center justify-between">
                    {{ form }}
                    <span class="text-[10px] bg-slate-100 px-2 py-0.5 rounded text-slate-400">10 examples</span>
                  </h4>
                  
                  <ol class="space-y-3">
                    <li v-for="(sentence, sIndex) in tenseData[form]" :key="sIndex" class="flex gap-3 text-slate-700 leading-relaxed">
                      <span class="text-slate-300 font-mono text-xs mt-1 w-4 shrink-0 text-right">{{ sIndex + 1 }}.</span>
                      <div class="sentence-container flex flex-wrap items-baseline">
                        <SentencePart v-for="(part, pIndex) in sentence.parts" :key="pIndex" :type="part.type">
                        {{ part.text }}
                        </SentencePart>
                        <span class="font-bold">{{ sentence.punctuation }}</span>
                      </div>
                    </li>
                  </ol>
                </BlockContainer>
              </div>
            </div>
          </div>
        </section>
      </main>

    </div>
  </div>
</template>

<style scoped>
.sentence-container {
  /* Ensure spacing is consistent even when wrapped */
  line-height: 1.8;
}

/* Custom scrollbar for better look */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #f1f5f9;
}
::-webkit-scrollbar-thumb {
  background: #cbd5e1;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #94a3b8;
}

@media print {
  body {
    background-color: white;
  }
  nav {
    display: none;
  }
}
</style>

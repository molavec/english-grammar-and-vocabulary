<script setup lang="ts">
import { 
  affirmativeSentences, 
  negativeSentences, 
  yesNoSentences, 
  questionWordsSentences 
} from './data/perfect-continuous'

useSeoMeta({
  title: 'Present Perfect Continuous — Example Sentences',
  description: 'Ten example sentences for each form using the same colors and structure as the grammar structure pages.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <PageTitle 
        title="Present Perfect Continuous — Example Sentences" 
        description="Ten example sentences for each form using the same colors and structure as the grammar structure pages." 
      />

      <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />

      <main class="grid gap-6 md:grid-cols-2 mt-8">
        
        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Affirmative</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in affirmativeSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Negative (5 contractions)</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in negativeSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Yes/No Questions</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in yesNoSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Question Words</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in questionWordsSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </section>
      </main>

      <AppFooter />
    </div>
  </div>
</template>

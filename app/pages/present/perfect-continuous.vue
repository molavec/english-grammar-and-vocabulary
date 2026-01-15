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
        
        <TopicCard 
          title="Affirmative"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in affirmativeSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </TopicCard>

        <TopicCard 
          title="Negative (5 contractions)"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in negativeSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </TopicCard>

        <TopicCard 
          title="Yes/No Questions"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in yesNoSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </TopicCard>

        <TopicCard 
          title="Question Words"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li v-for="(sentence, index) in questionWordsSentences" :key="index">
              <SentencePart 
                v-for="(part, pIndex) in sentence.parts" 
                :key="pIndex" 
                :type="part.type"
              >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
            </li>
          </ol>
        </TopicCard>
      </main>

      <AppFooter />
    </div>
  </div>
</template>

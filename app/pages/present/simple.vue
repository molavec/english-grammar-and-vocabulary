<script setup lang="ts">
import { 
  affirmativeSentences, 
  negativeSentences, 
  yesNoSentences, 
  questionWordsSentences 
} from './data/simple'

useSeoMeta({
  title: 'Present Simple — Example Sentences',
  description: 'Twenty example sentences using the same colors and structure as the grammar structure pages.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <PageTitle 
        title="Present Simple — Example Sentences" 
        description="Twenty example sentences using the same colors and structure as the grammar structure pages." 
      />

      <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />

      <main class="grid gap-6 md:grid-cols-2 mt-8">
        
        <TopicCard 
          title="Affirmative"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <!-- Structure -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Structure</span>
            </div>
            <div class="text-slate-500 mb-1">
              <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
            </div>
            <!-- <span class="subject">She</span> <span class="main-verb text-emerald-600">eats</span> <span
              class="complement">apples</span>. -->
          </div>

          <!-- Examples -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Examples</span>
            </div>
            <ol class="list-decimal list-inside space-y-2 text-slate-700">
              <li v-for="(sentence, index) in affirmativeSentences" :key="index">
                <SentencePart 
                  v-for="(part, pIndex) in sentence.parts" 
                  :key="pIndex" 
                  :type="part.type"
                >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
              </li>
            </ol>
          </div>
        </TopicCard>

        <TopicCard 
          title="Negative (5 contractions)"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <!-- Structure -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Structure</span>
            </div>
            <div class="text-slate-500 mb-1">
              <span class="subject">Subject</span> + <span class="auxiliary">Auxiliary</span> + <span class="not">Not</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
            </div>
          </div>

          <!-- Examples -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Examples</span>
            </div>
            <ol class="list-decimal list-inside space-y-2 text-slate-700">
              <li v-for="(sentence, index) in negativeSentences" :key="index">
                <SentencePart 
                  v-for="(part, pIndex) in sentence.parts" 
                  :key="pIndex" 
                  :type="part.type"
                >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
              </li>
            </ol>
          </div>
        </TopicCard>

        <TopicCard 
          title="Yes/No Questions"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <!-- Structure -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Structure</span>
            </div>
            <div class="text-slate-500 mb-1">
              <span class="auxiliary">Auxiliary</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
            </div>
          </div>

          <!-- Examples -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Examples</span>
            </div>
            <ol class="list-decimal list-inside space-y-2 text-slate-700">
              <li v-for="(sentence, index) in yesNoSentences" :key="index">
                <SentencePart 
                  v-for="(part, pIndex) in sentence.parts" 
                  :key="pIndex" 
                  :type="part.type"
                >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
              </li>
            </ol>
          </div>
        </TopicCard>

        <TopicCard 
          title="Question Words"
          borderColorClass="border-emerald-700"
          titleColorClass="text-emerald-700"
        >
          <!-- Structure -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Structure</span>
            </div>
            <div class="text-slate-500 mb-1">
              <span class="question-word">Question Word</span> + <span class="auxiliary">Auxiliary</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
            </div>
          </div>

          <!-- Examples -->
          <div>
            <div class="flex items-center gap-2">
              <span class="block text-[10px] uppercase font-normal text-slate-400">Examples</span>
            </div>
            <ol class="list-decimal list-inside space-y-2 text-slate-700">
              <li v-for="(sentence, index) in questionWordsSentences" :key="index">
                <SentencePart 
                  v-for="(part, pIndex) in sentence.parts" 
                  :key="pIndex" 
                  :type="part.type"
                >{{ part.text }}</SentencePart>{{ sentence.punctuation }}
              </li>
            </ol>
          </div>
        </TopicCard>
      </main>

    </div>
  </div>
</template>

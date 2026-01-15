<script setup lang="ts">
useSeoMeta({
  title: 'English Cheat Sheets',
  description: 'Explore vocabulary, examples of English tenses grouped by category.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <div class="flex items-center justify-center gap-2 mb-6">
        <img src="/favicon.svg" alt="Cheat Sheets for grammar and vocabulary in English" class="w-16 h-16">  
      </div>
      <PageTitle 
        title="English Cheat Sheets" 
        description="Explore vocabulary, examples of English tenses grouped by category." 
      />

      <!-- Prompts -->
      <section>
        <h2 class="text-3xl font-bold text-slate-700 mt-12 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-slate-100 rounded-lg">1</span> Prompts
        </h2>
        <div>
          <TopicCard
            title="Prompts"
            description="Common English prompts for writing and speaking using your favoriteAI assistant."
            border-color-class="border-amber-700"
            title-color-class="text-amber-700"
          >
            <div class="mb-6">
              <NuxtLink to="/prompts?type=fluency-coach" class="text-amber-600 hover:underline">English Fluency Coach</NuxtLink>
              <p>High-intensity practice for mastering tenses, phrasal verbs, and native-level pronunciation in real-world contexts.</p>
            </div>
          </TopicCard>
        </div>
      </section>

      <!-- Vocabulary -->
      <section>
        <h2 class="text-3xl font-bold text-slate-700 mt-12 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-slate-100 rounded-lg">2</span> Vocabulary
        </h2>
        <div class="grid gap-6 md:grid-cols-2">
          <TopicCard
            title="Nouns"
            description="Common English nouns with translations and synonyms."
            border-color-class="border-indigo-700"
            title-color-class="text-indigo-700"
          >
            <li>
              <NuxtLink to="/nouns?type=commons" class="text-indigo-600 hover:underline">Common</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/nouns?type=marketing" class="text-indigo-600 hover:underline">Marketing</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/nouns?type=body-parts" class="text-indigo-600 hover:underline">Body Parts</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/nouns?type=food-cook" class="text-indigo-600 hover:underline">Food & Cooking</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Verbs"
            description="Regular and irregular verbs with forms and translations."
            border-color-class="border-rose-700"
            title-color-class="text-rose-700"
          >
            <li>
              <NuxtLink to="/verbs" class="text-rose-600 hover:underline">Common Verbs List</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Adjectives"
            description="Common English adjectives with translations, synonyms and examples."
            border-color-class="border-orange-700"
            title-color-class="text-orange-700"
          >
            <li>
              <NuxtLink to="/adjectives" class="text-orange-600 hover:underline">Common Adjectives List</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Adverbs"
            description="Common English adverbs with translations, synonyms and examples."
            border-color-class="border-teal-700"
            title-color-class="text-teal-700"
          >
            <li>
              <NuxtLink to="/adverbs?type=frequency" class="text-teal-600 hover:underline">Frequency</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/adverbs?type=manner" class="text-teal-600 hover:underline">Manner</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/adverbs?type=place" class="text-teal-600 hover:underline">Place</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/adverbs?type=time" class="text-teal-600 hover:underline">Time</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/adverbs?type=degree" class="text-teal-600 hover:underline">Degree</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/adverbs?type=certainty" class="text-teal-600 hover:underline">Certainty</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Prepositions"
            description="Common English prepositions with translations, synonyms and examples."
            border-color-class="border-cyan-700"
            title-color-class="text-cyan-700"
          >
            <li>
              <NuxtLink to="/prepositions" class="text-cyan-600 hover:underline">Common Prepositions List</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Conjunctions"
            description="Common English conjunctions with translations, synonyms and examples."
            border-color-class="border-emerald-700"
            title-color-class="text-emerald-700"
          >
            <li>
              <NuxtLink to="/conjunctions" class="text-emerald-600 hover:underline">Common Conjunctions List</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Interjections"
            description="Common English interjections with translations, synonyms and examples."
            border-color-class="border-pink-700"
            title-color-class="text-pink-700"
          >
            <li>
              <NuxtLink to="/interjections" class="text-pink-600 hover:underline">Common Interjections List</NuxtLink>
            </li>
          </TopicCard>
        </div>
      </section>

      <!-- Basic Grammar -->
      <section>
        <h2 class="text-3xl font-bold text-slate-700 mt-12 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-slate-100 rounded-lg">3</span> Basic Grammar
        </h2>
        <div class="grid gap-6 md:grid-cols-2">
          <TopicCard
            title="Present Tenses"
            description="Explore forms like Simple, Continuous, Perfect, and Perfect Continuous for current actions."
            border-color-class="border-green-700"
            title-color-class="text-green-700"
          >
            <p class="mb-4">
              <NuxtLink to="/present/formula" class="text-green-600 hover:underline">Present Tense Formula</NuxtLink>
            </p>
            <li>
              <NuxtLink to="/present/simple" class="text-blue-600 hover:underline">Present Simple</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/present/continuous" class="text-blue-600 hover:underline">Present Continuous</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/present/perfect" class="text-blue-600 hover:underline">Present Perfect</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/present/perfect-continuous" class="text-blue-600 hover:underline">Present Perfect Continuous</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Past Tenses"
            description="Learn how to express completed actions, past habits, and events that happened before others."
            border-color-class="border-blue-700"
            title-color-class="text-blue-700"
          >
            <p class="mb-4">
              <NuxtLink to="/past/formula" class="text-blue-600 hover:underline">Past Tense Formula</NuxtLink>
            </p>
            <li>
              <NuxtLink to="/past/simple" class="text-blue-600 hover:underline">Past Simple</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/past/continuous" class="text-blue-600 hover:underline">Past Continuous</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/past/perfect" class="text-blue-600 hover:underline">Past Perfect</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/past/perfect-continuous" class="text-blue-600 hover:underline">Past Perfect Continuous</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Future Tenses"
            description="Understand how to express future plans, predictions, and scheduled events."
            border-color-class="border-purple-700"
            title-color-class="text-purple-700"
          >
            <p class="mb-4">
              <NuxtLink to="/future/formula" class="text-purple-600 hover:underline">Future Tense Formula</NuxtLink>
            </p>
            <li>
              <NuxtLink to="/future/simple" class="text-blue-600 hover:underline">Future Simple</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/future/continuous" class="text-blue-600 hover:underline">Future Continuous</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/future/perfect" class="text-blue-600 hover:underline">Future Perfect</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/future/perfect-continuous" class="text-blue-600 hover:underline">Future Perfect Continuous</NuxtLink>
            </li>
          </TopicCard>
  
          <TopicCard
            title="Special Cases"
            description="Master complex structures like Infinitive vs. Gerund usage in sentences."
            border-color-class="border-yellow-700"
            title-color-class="text-yellow-700"
          >
            <li>
              <NuxtLink to="/special/2-verbs" class="text-yellow-600 hover:underline">2 Verbs: Infinitive vs Gerund</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/special/2-verbs-infinitive-examples" class="text-yellow-600 hover:underline">2 Verbs infinitive examples</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/special/2-verbs-gerund-examples" class="text-yellow-600 hover:underline">2 Verbs gerund examples</NuxtLink>
            </li>
          </TopicCard>
        </div>
      </section>

      <section>
        <FaqsBlock />
      </section>

    </div>
  </div>
</template>

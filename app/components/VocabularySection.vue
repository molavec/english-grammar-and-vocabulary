<template>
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
</template>
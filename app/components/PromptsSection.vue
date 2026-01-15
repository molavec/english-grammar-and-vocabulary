<template>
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
</template>
<script setup lang="ts">
useSeoMeta({
  title: 'English Grammar & Vocabulary',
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
        title="English Grammar & Vocabulary" 
        description="Explore vocabulary, examples of English tenses grouped by category." 
      />

      <!-- Prompts -->
      <section>
        <PromptsSection />
      </section>
      
      <!-- Basic Grammar -->
      <section>
        <BasicGrammarSection />
      </section>

      <!-- Vocabulary -->
      <section>
        <VocabularySection />
      </section>

      <!-- Feedback -->
      <section>
        <FeedbackSection />
      </section>

      <!-- Faqs -->
      <section>
        <FaqsSection />
      </section>

    </div>
  </div>
</template>

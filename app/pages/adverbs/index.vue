<script setup lang="ts">
useSeoMeta({
  title: 'Adverbs',
  description: 'English Adverbs'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Adverbs" 
          description="Common English adverbs categorized by usage." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="text-center text-slate-600 py-12 bg-white rounded-xl shadow-md">
        <p class="text-xl font-semibold mb-2">Select a Category</p>
        <p>Please select a valid adverb category from the <NuxtLink to="/" class="text-blue-600 hover:underline">home page</NuxtLink>.</p>
      </div>

    </div>
  </div>
</template>

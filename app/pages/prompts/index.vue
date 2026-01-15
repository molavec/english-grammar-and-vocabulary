<script setup lang="ts">
// No query params needed here as this is the index page
// It serves as a fallback or landing if someone navigates to /prompts directly

useSeoMeta({
  title: 'Prompts',
  description: 'English learning prompts.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          title="Prompts" 
          description="Ready-to-use prompts for your AI language coach." 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
      </header>

      <div class="text-center text-slate-600 py-12 bg-white rounded-xl shadow-md">
        <p class="text-xl font-semibold mb-2">Select a Prompt</p>
        <p>Please select a valid prompt from the <NuxtLink to="/" class="text-blue-600 hover:underline">home page</NuxtLink>.</p>
      </div>

    </div>
  </div>
</template>

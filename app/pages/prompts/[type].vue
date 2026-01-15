<script setup lang="ts">
import { englishDrillConfig } from './data/fluency-coach'

const route = useRoute()
const type = route.params.type as string

const promptData = computed(() => {
  if (type === 'fluency-coach') {
    return englishDrillConfig
  }
  // Default to fluency-coach if no type is provided for testing, or handle error
  // But strictly following instruction "reciba query parameter".
  // If type is missing, promptData is null.
  return null
})

const copied = ref(false)

const copyToClipboard = () => {
  if (promptData.value?.prompt) {
    navigator.clipboard.writeText(promptData.value.prompt)
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  }
}

useSeoMeta({
  title: promptData.value ? `${promptData.value.title} - Prompts` : 'Prompts',
  description: promptData.value ? promptData.value.description : 'English learning prompts.'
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

      <!-- how to use it -->
      <div class="mb-8">
        <h2 class="text-2xl font-semibold mb-2">How to Use It</h2>
        <p><strong class="text-amber-700">Copy the prompt</strong> and <strong class="text-amber-700">paste it into your favorite AI assistant</strong> to get a grammar English coach.</p>
      </div>

      <div v-if="promptData">
        <TopicCard
          :title="promptData.title"
          :description="promptData.description"
          border-color-class="border-amber-700"
          title-color-class="text-amber-700"
        >
          <div class="flex flex-col items-end gap-4">
            
            <button 
              @click="copyToClipboard" 
              class="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 transition-colors font-semibold shadow-sm flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              {{ copied ? 'Copied!' : 'Copy Prompt' }}
            </button>

            <pre class="bg-slate-100 p-4 rounded-lg overflow-x-auto whitespace-pre-wrap text-slate-800 text-sm border border-slate-200 shadow-inner font-mono leading-relaxed">{{ promptData.prompt }}</pre>
            
            <button 
              @click="copyToClipboard" 
              class="px-4 py-2 bg-amber-600 text-white rounded hover:bg-amber-700 transition-colors font-semibold shadow-sm flex items-center gap-2"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-copy"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
              {{ copied ? 'Copied!' : 'Copy Prompt' }}
            </button>
          </div>
        </TopicCard>
      </div>
      
      <div v-else class="text-center text-slate-600 py-12 bg-white rounded-xl shadow-md">
        <p class="text-xl font-semibold mb-2">Prompt Not Found</p>
        <p>Please select a valid prompt from the home page.</p>
      </div>

    </div>
  </div>
</template>

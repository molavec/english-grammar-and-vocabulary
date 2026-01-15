<script setup lang="ts">
const feedbackLink = 'https://ig.me/m/liosinfo'
</script>

<template>
  <h2 class="text-2xl font-bold text-slate-700 mt-12 mb-8 flex items-center gap-2">
    Feedback & Contributions
  </h2>

  <div class="bg-gradient-to-br from-indigo-50 to-white p-8 rounded-xl shadow-sm border border-indigo-100">
    <div class="flex flex-col md:flex-row gap-8 items-end justify-between">
      <div>
        <h3 class="text-xl font-semibold text-slate-800 mb-4">
          Help us improve!
        </h3>
        <p class="text-slate-600 mb-4 leading-relaxed">
          We invite you to provide feedback to improve these cheat sheets. Your insights are valuable to us!
        </p>
        <p class="text-slate-600 mb-2 font-medium">
          Feel free to suggest:
        </p>
        <ul class="list-disc list-inside text-slate-600 mb-4 space-y-1 ml-2">
           <li>Adding new prompts</li>
           <li>Adding new grammatical structures</li>
           <li>Adding verbs or nouns</li>
           <li>Improving categories</li>
        </ul>
      </div>
      
      <div class="flex flex-col justify-end items-end gap-4 w-64">
         <a 
           :href="feedbackLink"
           target="_blank"
           class="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-colors flex items-center gap-2 shadow-sm"
         >
           <span>Contact to the author</span>
         </a>
      </div>
    </div>
  </div>
</template>

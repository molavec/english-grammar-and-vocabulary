<script setup lang="ts">
useSeoMeta({
  title: 'Past Tenses Grammar Structure',
  description: 'Learn the grammar structure for all English past tenses.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="mb-12">
        <PageTitle 
        title="Past Tenses" 
        description="Structure of past tenses" 
      />
      <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />
      </header>

      <!-- Section: Past -->
      <div class="mb-16">
        <h2 class="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-blue-100 rounded-lg">2</span> Past Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Past Simple -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Simple</h3>
            <p class="text-xs text-slate-500 mb-4">Finished past actions</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">We</span> <span class="main-verb">played</span> <span
                  class="complement">soccer</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">We</span> <span class="auxiliary">did</span> <span class="not">not</span> <span
                  class="main-verb">play</span> <span class="complement">soccer</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Did</span> <span class="subject">we</span> <span class="main-verb">play</span>
                <span class="complement">soccer</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">When</span> <span class="auxiliary">did</span> <span class="subject">we</span>
                <span class="main-verb">play</span> <span class="complement">soccer</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Past Continuous -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Continuous</h3>
            <p class="text-xs text-slate-500 mb-4">Interrupted past actions</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">You</span> <span class="auxiliary">were</span> <span
                  class="main-verb">sleeping</span> <span class="complement">then</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">You</span> <span class="auxiliary">were</span> <span class="not">not</span> <span
                  class="main-verb">sleeping</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Were</span> <span class="subject">you</span> <span
                  class="main-verb">sleeping</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">Why</span> <span class="auxiliary">were</span> <span
                  class="subject">you</span> <span class="main-verb">sleeping</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Past Perfect -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Perfect</h3>
            <p class="text-xs text-slate-500 mb-4">Past before another past</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">I</span> <span class="auxiliary">had</span> <span class="main-verb">left</span>
                <span class="complement">already</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">I</span> <span class="auxiliary">had</span> <span class="not">not</span> <span
                  class="main-verb">left</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Had</span> <span class="subject">I</span> <span class="main-verb">left</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">Where</span> <span class="auxiliary">had</span> <span class="subject">I</span>
                <span class="main-verb">left</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Past Perfect Continuous -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2 text-xs md:text-base">Past Perf. Cont.</h3>
            <p class="text-xs text-slate-500 mb-4">Ongoing past before event</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">She</span> <span class="auxiliary">had been</span> <span
                  class="main-verb">waiting</span> <span class="complement">hours</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">She</span> <span class="auxiliary">had</span> <span class="not">not</span> <span
                  class="auxiliary">been</span> <span class="main-verb">waiting</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Had</span> <span class="subject">she</span> <span class="auxiliary">been</span>
                <span class="main-verb">waiting</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">How long</span> <span class="auxiliary">had</span> <span
                  class="subject">she</span> <span class="auxiliary">been</span> <span class="main-verb">waiting</span>?
              </div>
            </div>
          </BlockContainer>
        </div>
      </div>

    </div>
  </div>
</template>

<style scoped>
</style>
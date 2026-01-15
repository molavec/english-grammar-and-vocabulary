<script setup lang="ts">
useSeoMeta({
  title: 'Future Tenses Grammar Structure',
  description: 'Learn the grammar structure for all English future tenses.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="mb-12">
        <PageTitle 
          title="Future Tense" 
          description="Structure of future tenses" 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
        <StructureKey />
      </header>

      <!-- Section: Future -->
      <div class="mb-16">
        <h2 class="text-2xl font-bold text-purple-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-purple-100 rounded-lg">3</span> Future Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Future Simple -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Simple</h3>
            <p class="text-xs text-slate-500 mb-4">Predictions & Promises</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">We</span> <span class="auxiliary">will</span> <span class="main-verb">travel</span>
                <span class="complement">soon</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">We</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="main-verb">travel</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Will</span> <span class="subject">we</span> <span class="main-verb">travel</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">Where</span> <span class="auxiliary">will</span> <span
                  class="subject">we</span> <span class="main-verb">travel</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Future Continuous -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Continuous</h3>
            <p class="text-xs text-slate-500 mb-4">Future in-progress actions</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">I</span> <span class="auxiliary">will be</span> <span
                  class="main-verb">flying</span> <span class="complement">at 9</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">I</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">be</span> <span class="main-verb">flying</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Will</span> <span class="subject">I</span> <span class="auxiliary">be</span> <span
                  class="main-verb">flying</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">When</span> <span class="auxiliary">will</span> <span class="subject">I</span>
                <span class="auxiliary">be</span> <span class="main-verb">flying</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Future Perfect -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Perfect</h3>
            <p class="text-xs text-slate-500 mb-4">Finished by future point</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">He</span> <span class="auxiliary">will have</span> <span
                  class="main-verb">won</span> <span class="complement">by June</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">He</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">have</span> <span class="main-verb">won</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Will</span> <span class="subject">he</span> <span class="auxiliary">have</span>
                <span class="main-verb">won</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">What</span> <span class="auxiliary">will</span> <span
                  class="subject">he</span> <span class="auxiliary">have</span> <span class="main-verb">won</span>?
              </div>
            </div>
          </BlockContainer>

          <!-- Future Perfect Continuous -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2 text-xs md:text-base">Future Perf. Cont.</h3>
            <p class="text-xs text-slate-500 mb-4">Duration up to future point</p>
            <div class="space-y-4 text-sm">
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
                <span class="subject">You</span> <span class="auxiliary">will have been</span> <span
                  class="main-verb">living</span> <span class="complement">here</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
                <span class="subject">You</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">have been</span> <span class="main-verb">living</span>.
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
                <span class="auxiliary">Will</span> <span class="subject">you</span> <span class="auxiliary">have
                  been</span> <span class="main-verb">living</span>?
              </div>
              <div>
                <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
                <span class="question-word">How long</span> <span class="auxiliary">will</span> <span
                  class="subject">you</span> <span class="auxiliary">have been</span> <span
                  class="main-verb">living</span>?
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

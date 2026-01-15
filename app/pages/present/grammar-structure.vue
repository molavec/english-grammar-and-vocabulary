<script setup lang="ts">
useSeoMeta({
  title: 'Present Tenses Grammar Structure',
  description: 'Learn the grammar structure for all English present tenses.'
})
</script>

<template>

  <div class="p-4 md:p-8">
  <div class="max-w-7xl mx-auto">
    <header class="mb-12">
      <PageTitle 
        title="Present Tense" 
        description="Structure of present tenses" 
      />
      <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />
    </header>


    <!-- Section: Present -->
    <div class="mb-16">
      <h2 class="text-2xl font-bold text-green-700 mb-6 flex items-center gap-2">
        <span class="px-3 py-1 bg-green-100 rounded-lg">1</span> Present Tenses
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <!-- Present Simple -->
        <BlockContainer border-color="border-green-700">
          <h3 class="font-extrabold text-lg mb-2">Present Simple</h3>
          <p class="text-xs text-slate-500 mb-4">Habits & General Truths</p>
          <div class="space-y-4 text-sm">
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
              <span class="subject">She</span> <span class="main-verb text-emerald-600">eats</span> <span
                class="complement">apples</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
              <span class="subject">She</span> <span class="auxiliary">does</span> <span class="not">not</span> <span
                class="main-verb">eat</span> <span class="complement">apples</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
              <span class="auxiliary">Does</span> <span class="subject">she</span> <span class="main-verb">eat</span>
              <span class="complement">apples</span>?
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
              <span class="question-word">What</span> <span class="auxiliary">does</span> <span
                class="subject">she</span> <span class="main-verb">eat</span>?
            </div>
          </div>
        </BlockContainer>
        

        <!-- Present Continuous -->
        <BlockContainer border-color="border-green-700">
          <h3 class="font-extrabold text-lg mb-2">Present Continuous</h3>
          <p class="text-xs text-slate-500 mb-4">Actions happening now</p>
          <div class="space-y-4 text-sm">
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
              <span class="subject">I</span> <span class="auxiliary">am</span> <span class="main-verb">working</span>
              <span class="complement">now</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
              <span class="subject">I</span> <span class="auxiliary">am</span> <span class="not">not</span> <span
                class="main-verb">working</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
              <span class="auxiliary">Am</span> <span class="subject">I</span> <span class="main-verb">working</span>?
            </div>
            <div>
              <span class="block text-[10px) uppercase font-bold text-slate-400">Question Word</span>
              <span class="question-word">Where</span> <span class="auxiliary">am</span> <span class="subject">I</span>
              <span class="main-verb">working</span>?
            </div>
          </div>
        </BlockContainer>

        <!-- Present Perfect -->
        <BlockContainer border-color="border-green-700">
          <h3 class="font-extrabold text-lg mb-2">Present Perfect</h3>
          <p class="text-xs text-slate-500 mb-4">Past actions, present result</p>
          <div class="space-y-4 text-sm">
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
              <span class="subject">They</span> <span class="auxiliary">have</span> <span
                class="main-verb">finished</span> <span class="complement">tasks</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
              <span class="subject">They</span> <span class="auxiliary">have</span> <span class="not">not</span> <span
                class="main-verb">finished</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
              <span class="auxiliary">Have</span> <span class="subject">they</span> <span
                class="main-verb">finished</span>?
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
              <span class="question-word">What</span> <span class="auxiliary">have</span> <span
                class="subject">they</span> <span class="main-verb">finished</span>?
            </div>
          </div>
        </BlockContainer>

        <!-- Present Perfect Continuous -->
        <BlockContainer border-color="border-green-700">
          <h3 class="font-extrabold text-lg mb-2 text-xs md:text-base">Present Perf. Cont.</h3>
          <p class="text-xs text-slate-500 mb-4">Duration up to now</p>
          <div class="space-y-4 text-sm">
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Affirmative</span>
              <span class="subject">He</span> <span class="auxiliary">has been</span> <span
                class="main-verb">studying</span> <span class="complement">late</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Negative</span>
              <span class="subject">He</span> <span class="auxiliary">has</span> <span class="not">not</span> <span
                class="auxiliary">been</span> <span class="main-verb">studying</span>.
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Interrogative</span>
              <span class="auxiliary">Has</span> <span class="subject">he</span> <span class="auxiliary">been</span>
              <span class="main-verb">studying</span>?
            </div>
            <div>
              <span class="block text-[10px] uppercase font-bold text-slate-400">Question Word</span>
              <span class="question-word">Why</span> <span class="auxiliary">has</span> <span class="subject">he</span>
              <span class="auxiliary">been</span> <span class="main-verb">studying</span>?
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
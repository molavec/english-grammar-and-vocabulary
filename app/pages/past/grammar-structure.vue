<script setup lang="ts">
useSeoMeta({
  title: 'Past Tenses Grammar Structure',
  description: 'Learn the grammar structure for all English past tenses.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="mb-4">
        <PageTitle 
        title="Past Tenses" 
        description="Structure of past tenses" 
      />
      <NuxtLink to="/" class="print-hidden text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />
      </header>

      <!-- Section: Past -->
      <div class="mb-16">
        <h2 class="text-xl font-bold text-blue-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-blue-100 rounded-lg">2</span> Past Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Past Simple -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Simple</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Finished past actions</p>
            <TenseTimeline tenseName="Past Simple" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">We</span> <span class="main-verb">played</span> <span
                  class="complement">soccer</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Did</span> + <span class="not">Not</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">We</span> <span class="auxiliary">did</span> <span class="not">not</span> <span
                  class="main-verb">play</span> <span class="complement">soccer</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Did</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Did</span> <span class="subject">we</span> <span class="main-verb">play</span>
                <span class="complement">soccer</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Did</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">When</span> <span class="auxiliary">did</span> <span class="subject">we</span>
                <span class="main-verb">play</span> <span class="complement">soccer</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Past Continuous -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Continuous</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Interrupted past actions</p>
            <TenseTimeline tenseName="Past Continuous" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Was/Were</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">You</span> <span class="auxiliary">were</span> <span
                  class="main-verb">sleeping</span> <span class="complement">then</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Was/Were</span> + <span class="not">Not</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">You</span> <span class="auxiliary">were</span> <span class="not">not</span> <span
                  class="main-verb">sleeping</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Was/Were</span> + <span class="subject">Subject</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Were</span> <span class="subject">you</span> <span
                  class="main-verb">sleeping</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Was/Were</span> + <span class="subject">Subject</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">Why</span> <span class="auxiliary">were</span> <span
                  class="subject">you</span> <span class="main-verb">sleeping</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Past Perfect -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2">Past Perfect</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Past before another past</p>
            <TenseTimeline tenseName="Past Perfect" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Had</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">I</span> <span class="auxiliary">had</span> <span class="main-verb">left</span>
                <span class="complement">already</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Had</span> + <span class="not">Not</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">I</span> <span class="auxiliary">had</span> <span class="not">not</span> <span
                  class="main-verb">left</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Had</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Had</span> <span class="subject">I</span> <span class="main-verb">left</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Had</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">Where</span> <span class="auxiliary">had</span> <span class="subject">I</span>
                <span class="main-verb">left</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Past Perfect Continuous -->
          <BlockContainer border-color="border-blue-700">
            <h3 class="font-extrabold text-lg mb-2 text-xs md:text-base">Past Perf. Cont.</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Ongoing past before event</p>
            <TenseTimeline tenseName="Past Perfect Continuous" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Had + Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">She</span> <span class="auxiliary">had been</span> <span
                  class="main-verb">waiting</span> <span class="complement">hours</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Had</span> + <span class="not">Not</span> + <span class="auxiliary">Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">She</span> <span class="auxiliary">had</span> <span class="not">not</span> <span
                  class="auxiliary">been</span> <span class="main-verb">waiting</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Had</span> + <span class="subject">Subject</span> + <span class="auxiliary">Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Had</span> <span class="subject">she</span> <span class="auxiliary">been</span>
                <span class="main-verb">waiting</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/past/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Had</span> + <span class="subject">Subject</span> + <span class="auxiliary">Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">How long</span> <span class="auxiliary">had</span> <span
                  class="subject">she</span> <span class="auxiliary">been</span> <span class="main-verb">waiting</span>? -->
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
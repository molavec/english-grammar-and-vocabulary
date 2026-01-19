<script setup lang="ts">
useSeoMeta({
  title: 'Future Tenses Grammar Structure',
  description: 'Learn the grammar structure for all English future tenses.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="mb-4">
        <PageTitle 
          title="Future Tense" 
          description="Structure of future tenses" 
        />
        <NuxtLink to="/" class="print-hidden text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
        <StructureKey />
      </header>

      <!-- Section: Future -->
      <div class="mb-16">
        <h2 class="text-xl font-bold text-purple-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-purple-100 rounded-lg">3</span> Future Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Future Simple -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Simple</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Predictions & Promises</p>
            <TenseTimeline tenseName="Future Simple" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">We</span> <span class="auxiliary">will</span> <span class="main-verb">travel</span>
                <span class="complement">soon</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will</span> + <span class="not">Not</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">We</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="main-verb">travel</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Will</span> <span class="subject">we</span> <span class="main-verb">travel</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/simple" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">Where</span> <span class="auxiliary">will</span> <span
                  class="subject">we</span> <span class="main-verb">travel</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Future Continuous -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Continuous</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Future in-progress actions</p>
            <TenseTimeline tenseName="Future Continuous" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will + Be</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">I</span> <span class="auxiliary">will be</span> <span
                  class="main-verb">flying</span> <span class="complement">at 9</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will</span> + <span class="not">Not</span> + <span class="auxiliary">Be</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">I</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">be</span> <span class="main-verb">flying</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Be</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Will</span> <span class="subject">I</span> <span class="auxiliary">be</span> <span
                  class="main-verb">flying</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Be</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">When</span> <span class="auxiliary">will</span> <span class="subject">I</span>
                <span class="auxiliary">be</span> <span class="main-verb">flying</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Future Perfect -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2">Future Perfect</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Finished by future point</p>
            <TenseTimeline tenseName="Future Perfect" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will + Have</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">He</span> <span class="auxiliary">will have</span> <span
                  class="main-verb">won</span> <span class="complement">by June</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will</span> + <span class="not">Not</span> + <span class="auxiliary">Have</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">He</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">have</span> <span class="main-verb">won</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Have</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Will</span> <span class="subject">he</span> <span class="auxiliary">have</span>
                <span class="main-verb">won</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Have</span> + <span class="main-verb">Main Verb</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">What</span> <span class="auxiliary">will</span> <span
                  class="subject">he</span> <span class="auxiliary">have</span> <span class="main-verb">won</span>? -->
              </div>
            </div>
          </BlockContainer>

          <!-- Future Perfect Continuous -->
          <BlockContainer border-color="border-purple-500">
            <h3 class="font-extrabold text-lg mb-2 text-xs md:text-base">Future Perf. Cont.</h3>
            <p class="text-xs text-slate-500 mb-2"><b>Context:</b> Duration up to future point</p>
            <TenseTimeline tenseName="Future Perfect Continuous" />
            <div class="space-y-4 text-sm">
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Affirmative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will + Have + Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">You</span> <span class="auxiliary">will have been</span> <span
                  class="main-verb">living</span> <span class="complement">here</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Negative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="subject">Subject</span> + <span class="auxiliary">Will</span> + <span class="not">Not</span> + <span class="auxiliary">Have + Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="subject">You</span> <span class="auxiliary">will</span> <span class="not">not</span> <span
                  class="auxiliary">have been</span> <span class="main-verb">living</span>. -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Interrogative</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Have + Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="auxiliary">Will</span> <span class="subject">you</span> <span class="auxiliary">have
                  been</span> <span class="main-verb">living</span>? -->
              </div>
              <div>
                <div class="flex items-center gap-2">
                  <span class="block text-md uppercase font-normal text-slate-400">Question Word</span>
                  <span class="block text-[10px] uppercase font-normal text-slate-400"><NuxtLink to="/future/perfect-continuous" class="print-hidden underline hover:text-blue-500 hover:font-bold">See Examples</NuxtLink></span>
                </div>
                <div class="text-slate-500 mb-1">
                  <span class="question-word">Question Word</span> + <span class="auxiliary">Will</span> + <span class="subject">Subject</span> + <span class="auxiliary">Have + Been</span> + <span class="main-verb text-green-600">Verb + ing</span> + <span class="complement">Complement</span>
                </div>
                <!-- <span class="question-word">How long</span> <span class="auxiliary">will</span> <span
                  class="subject">you</span> <span class="auxiliary">have been</span> <span
                  class="main-verb">living</span>? -->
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

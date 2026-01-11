<script setup>

useHead({
  title: 'Future Tenses',
  meta: [
    { name: 'description', content: 'Structure of future tenses' },
  ]
})

</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="text-center mb-12">
        <h1 class="text-4xl md:text-4xl font-extrabold text-slate-900 mb-4">
          English Verb <span class="text-purple-700">Future Tenses</span>
        </h1>

        <!-- Structure Key -->
        <div class="mt-8 flex flex-wrap justify-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <span class="flex items-center gap-2 subject">
            <span class="w-3 h-3 rounded-full bg-blue-600"></span>
            Subject
          </span>
          <span class="flex items-center gap-2 auxiliary">
            <span class="w-3 h-3 rounded-full bg-yellow-600"></span>
            Auxiliary/Modal
          </span>
          <span class="flex items-center gap-2 main-verb">
            <span class="w-3 h-3 rounded-full bg-green-600"></span>
            Main Verb
          </span>
          <span class="flex items-center gap-2 not">
            <span class="w-3 h-3 rounded-full bg-red-600"></span>
            Not
          </span>
          <span class="flex items-center gap-2 question-word">
            <span class="w-3 h-3 rounded-full bg-pink-600"></span>
            Question Word
          </span>
          <span class="flex items-center gap-2 complement">
            <span class="w-3 h-3 rounded-full bg-purple-600"></span>
            Complement
          </span>
        </div>
      </header>

      <!-- Section: Future -->
      <div class="mb-16">
        <h2 class="text-2xl font-bold text-purple-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-purple-100 rounded-lg">3</span> Future Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Future Simple -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-purple-500">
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
          </div>

          <!-- Future Continuous -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-purple-500">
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
          </div>

          <!-- Future Perfect -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-purple-500">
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
          </div>

          <!-- Future Perfect Continuous -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-purple-500">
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
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Specific coloring for structure parts */
.subject {
  color: #2563eb;
  font-weight: bold;
}

/* Blue */
.auxiliary {
  color: #ca8004;
  font-weight: bold;
}

/* Orange */
.not {
  color: #dc2626;
  font-weight: bold;
}

/* Red */
.main-verb {
  color: #059669;
  font-weight: bold;
}

/* Green */
.complement {
  color: #7c3aed;
  font-weight: bold;
}

/* Purple */
.question-word {
  color: #db2777;
  font-weight: bold;
}

/* Pink */

.tense-card {
  transition: transform 0.2s ease;
  border-top-width: 8px;
}

.tense-card:hover {
  transform: translateY(-4px);
}
</style>

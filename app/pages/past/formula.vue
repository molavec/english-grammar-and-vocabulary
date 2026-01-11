<script setup>

useHead({
  title: 'Past Tenses',
  meta: [
    { name: 'description', content: 'Structure of past tenses' },
  ]
})

</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-7xl mx-auto">
      <header class="text-center mb-12">
        <h1 class="text-4xl md:text-4xl font-extrabold text-slate-900 mb-4 italic">English Verb <span
            class="text-blue-700">Past Tenses</span></h1>

        <!-- Structure Key -->
        <div class="mt-8 flex flex-wrap justify-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-200">
          <span class="flex items-center gap-2 subject"><span class="w-3 h-3 rounded-full bg-blue-600"></span>
            Subject</span>
          <span class="flex items-center gap-2 auxiliary"><span class="w-3 h-3 rounded-full bg-yellow-600"></span>
            Auxiliary/Modal</span>
          <span class="flex items-center gap-2 main-verb"><span class="w-3 h-3 rounded-full bg-green-600"></span>
            Main Verb</span>
          <span class="flex items-center gap-2 not"><span class="w-3 h-3 rounded-full bg-red-600"></span>
            Not</span>
          <span class="flex items-center gap-2 question-word"><span class="w-3 h-3 rounded-full bg-pink-600"></span>
            Question Word</span>
          <span class="flex items-center gap-2 complement"><span class="w-3 h-3 rounded-full bg-purple-600"></span>
            Complement</span>
        </div>
      </header>

      <!-- Section: Past -->
      <div class="mb-16">
        <h2 class="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-2">
          <span class="px-3 py-1 bg-blue-100 rounded-lg">2</span> Past Tenses
        </h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          <!-- Past Simple -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-blue-500">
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
          </div>

          <!-- Past Continuous -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-blue-500">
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
          </div>

          <!-- Past Perfect -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-blue-500">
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
          </div>

          <!-- Past Perfect Continuous -->
          <div class="tense-card bg-white p-5 rounded-xl shadow-md border-blue-500">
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

    .force-break {
      white-space: pre-wrap;
      /* Preserves spaces and wraps text as needed */
    }
</style>
<script setup>

useHead({
  title: 'Present Tenses',
  meta: [
    { name: 'description', content: 'Structure of present tenses' },
  ]
})

</script>

<template>

  <div class="p-4 md:p-8">
  <div class="max-w-7xl mx-auto">
    <header class="text-center mb-12">
      <h1 class="text-4xl md:text-4xl font-extrabold text-slate-900 mb-4 italic">English Verb <span
          class="text-emerald-700">Present Tenses</span></h1>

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

    <!-- Section: Present -->
    <div class="mb-16">
      <h2 class="text-2xl font-bold text-emerald-700 mb-6 flex items-center gap-2">
        <span class="px-3 py-1 bg-emerald-100 rounded-lg">1</span> Present Tenses
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        <!-- Present Simple -->
        <div class="tense-card bg-white p-5 rounded-xl shadow-md border-emerald-500">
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
        </div>

        <!-- Present Continuous -->
        <div class="tense-card bg-white p-5 rounded-xl shadow-md border-emerald-500">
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
        </div>

        <!-- Present Perfect -->
        <div class="tense-card bg-white p-5 rounded-xl shadow-md border-emerald-500">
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
        </div>

        <!-- Present Perfect Continuous -->
        <div class="tense-card bg-white p-5 rounded-xl shadow-md border-emerald-500">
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
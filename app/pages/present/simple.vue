<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <AppHeader 
        title="Present Simple — Example Sentences" 
        description="Twenty example sentences using the same colors and structure as the formula pages." 
      />

      <div class="mt-6 flex flex-wrap justify-center gap-4 bg-white p-3 rounded-xl shadow-sm border border-slate-200">
        <span class="flex items-center gap-2 subject">
          <span class="w-3 h-3 rounded-full bg-blue-600"></span>
          Subject
        </span>
        <span class="flex items-center gap-2 auxiliary">
          <span class="w-3 h-3 rounded-full bg-yellow-600"></span>
          Auxiliary
        </span>
        <span class="flex items-center gap-2 main-verb">
          <span class="w-3 h-3 rounded-full bg-green-600"></span>
          Main Verb
        </span>
        <span class="flex items-center gap-2 not">
          <span class="w-3 h-3 rounded-full bg-red-600"></span>
          Not
        </span>
        <span class="flex items-center gap-2 complement">
          <span class="w-3 h-3 rounded-full bg-purple-600"></span>
          Complement
        </span>
      </div>

      <main class="grid gap-6 md:grid-cols-2 mt-8">
        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Affirmative</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="subject">I</SentencePart>
              <SentencePart type="main-verb">work</SentencePart>
              <SentencePart type="complement">from home</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>
              <SentencePart type="main-verb">read</SentencePart>
              <SentencePart type="complement">books</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">We</SentencePart>
              <SentencePart type="main-verb">play</SentencePart>
              <SentencePart type="complement">tennis</SentencePart>
              <SentencePart type="complement">on Sundays</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">They</SentencePart>
              <SentencePart type="main-verb">live</SentencePart>
              <SentencePart type="complement">in Madrid</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>
              <SentencePart type="main-verb">watches</SentencePart>
              <SentencePart type="complement">movies</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>
              <SentencePart type="main-verb">teaches</SentencePart>
              <SentencePart type="complement">English</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">It</SentencePart>
              <SentencePart type="main-verb">rains</SentencePart>
              <SentencePart type="complement">a lot here</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">Maria</SentencePart>
              <SentencePart type="main-verb">speaks</SentencePart>
              <SentencePart type="complement">Spanish</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The cat</SentencePart>
              <SentencePart type="main-verb">sleeps</SentencePart>
              <SentencePart type="complement">on the couch</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">Birds</SentencePart>
              <SentencePart type="main-verb">fly</SentencePart>
              <SentencePart type="complement">south</SentencePart>.
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Negative (5 contractions)</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="subject">I</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="not">not</SentencePart>
              <SentencePart type="main-verb">like</SentencePart>
              <SentencePart type="complement">coffee</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="not">not</SentencePart>
              <SentencePart type="main-verb">drive</SentencePart>
              <SentencePart type="complement">to work</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>
              <SentencePart type="auxiliary">does</SentencePart>
              <SentencePart type="not">not</SentencePart>
              <SentencePart type="main-verb">eat</SentencePart>
              <SentencePart type="complement">meat</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>
              <SentencePart type="auxiliary">does</SentencePart>
              <SentencePart type="not">not</SentencePart>
              <SentencePart type="main-verb">call</SentencePart>
              <SentencePart type="complement">often</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The dog</SentencePart>
              <SentencePart type="auxiliary">does</SentencePart>
              <SentencePart type="not">not</SentencePart>
              <SentencePart type="main-verb">bark</SentencePart>
              <SentencePart type="complement">at night</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">I</SentencePart>
              <SentencePart type="auxiliary">don't</SentencePart>
              <SentencePart type="main-verb">drink</SentencePart>
              <SentencePart type="complement">tea</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>
              <SentencePart type="auxiliary">don't</SentencePart>
              <SentencePart type="main-verb">study</SentencePart>
              <SentencePart type="complement">French</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>
              <SentencePart type="auxiliary">doesn't</SentencePart>
              <SentencePart type="main-verb">swim</SentencePart>
              <SentencePart type="complement">well</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>
              <SentencePart type="auxiliary">doesn't</SentencePart>
              <SentencePart type="main-verb">play</SentencePart>
              <SentencePart type="complement">the piano</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The children</SentencePart>
              <SentencePart type="auxiliary">don't</SentencePart>
              <SentencePart type="main-verb">watch</SentencePart>
              <SentencePart type="complement">TV</SentencePart>
              <SentencePart type="complement">after dinner</SentencePart>.
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Yes/No Questions</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">I</SentencePart>
              <SentencePart type="main-verb">need</SentencePart>
              <SentencePart type="complement">a ticket</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">you</SentencePart>
              <SentencePart type="main-verb">know</SentencePart>
              <SentencePart type="complement">the answer</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>
              <SentencePart type="subject">he</SentencePart>
              <SentencePart type="main-verb">play</SentencePart>
              <SentencePart type="complement">guitar</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>
              <SentencePart type="subject">she</SentencePart>
              <SentencePart type="main-verb">work</SentencePart>
              <SentencePart type="complement">here</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">they</SentencePart>
              <SentencePart type="main-verb">speak</SentencePart>
              <SentencePart type="complement">English</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">we</SentencePart>
              <SentencePart type="main-verb">have</SentencePart>
              <SentencePart type="complement">time</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>
              <SentencePart type="subject">it</SentencePart>
              <SentencePart type="main-verb">open</SentencePart>
              <SentencePart type="complement">today</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">birds</SentencePart>
              <SentencePart type="main-verb">migrate</SentencePart>
              <SentencePart type="complement">in autumn</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>
              <SentencePart type="subject">students</SentencePart>
              <SentencePart type="main-verb">study</SentencePart>
              <SentencePart type="complement">hard</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>
              <SentencePart type="subject">your brother</SentencePart>
              <SentencePart type="main-verb">live</SentencePart>
              <SentencePart type="complement">nearby</SentencePart>?
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Question Words</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="complement">Where</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">you</SentencePart>
              <SentencePart type="main-verb">work</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">What</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">they</SentencePart>
              <SentencePart type="main-verb">eat</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">When</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">classes</SentencePart>
              <SentencePart type="main-verb">start</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">Why</SentencePart>
              <SentencePart type="auxiliary">does</SentencePart>
              <SentencePart type="subject">she</SentencePart>
              <SentencePart type="main-verb">smile</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">How</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">you</SentencePart>
              <SentencePart type="main-verb">make</SentencePart>
              <SentencePart type="complement">coffee</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">Which</SentencePart>
              <SentencePart type="auxiliary">book</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">you</SentencePart>
              <SentencePart type="main-verb">recommend</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">Who</SentencePart>
              <SentencePart type="auxiliary">teaches</SentencePart>
              <SentencePart type="subject">this class</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">Who</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">you</SentencePart>
              <SentencePart type="main-verb">see</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">How often</SentencePart>
              <SentencePart type="auxiliary">do</SentencePart>
              <SentencePart type="subject">they</SentencePart>
              <SentencePart type="main-verb">visit</SentencePart>?
            </li>
            <li>
              <SentencePart type="complement">What time</SentencePart>
              <SentencePart type="auxiliary">does</SentencePart>
              <SentencePart type="subject">the train</SentencePart>
              <SentencePart type="main-verb">leave</SentencePart>?
            </li>
          </ol>
        </section>
      </main>

      <AppFooter />
    </div>
  </div>
</template>

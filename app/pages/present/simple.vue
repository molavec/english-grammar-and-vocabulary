<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <PageTitle 
        title="Present Simple — Example Sentences" 
        description="Twenty example sentences using the same colors and structure as the formula pages." 
      />

      <NuxtLink to="/" class="text-blue-600 hover:underline inline-block">&larr; Back to Home</NuxtLink>
      <StructureKey />

      <main class="grid gap-6 md:grid-cols-2 mt-8">
        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Affirmative</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="subject">I</SentencePart>&nbsp;
              <SentencePart type="main-verb">work</SentencePart>&nbsp;
              <SentencePart type="complement">from home</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>&nbsp;
              <SentencePart type="main-verb">read</SentencePart>&nbsp;
              <SentencePart type="complement">books</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">We</SentencePart>&nbsp;
              <SentencePart type="main-verb">play</SentencePart>&nbsp;
              <SentencePart type="complement">tennis</SentencePart>&nbsp;
              <SentencePart type="complement">on Sundays</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">They</SentencePart>&nbsp;
              <SentencePart type="main-verb">live</SentencePart>&nbsp;
              <SentencePart type="complement">in Madrid</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>&nbsp;
              <SentencePart type="main-verb">watches</SentencePart>&nbsp;
              <SentencePart type="complement">movies</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>&nbsp;
              <SentencePart type="main-verb">teaches</SentencePart>&nbsp;
              <SentencePart type="complement">English</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">It</SentencePart>&nbsp;
              <SentencePart type="main-verb">rains</SentencePart>&nbsp;
              <SentencePart type="complement">a lot here</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">Maria</SentencePart>&nbsp;
              <SentencePart type="main-verb">speaks</SentencePart>&nbsp;
              <SentencePart type="complement">Spanish</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The cat</SentencePart>&nbsp;
              <SentencePart type="main-verb">sleeps</SentencePart>&nbsp;
              <SentencePart type="complement">on the couch</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">Birds</SentencePart>&nbsp;
              <SentencePart type="main-verb">fly</SentencePart>&nbsp;
              <SentencePart type="complement">south</SentencePart>.
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Negative (5 contractions)</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="subject">I</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="not">not</SentencePart>&nbsp;
              <SentencePart type="main-verb">like</SentencePart>&nbsp;
              <SentencePart type="complement">coffee</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="not">not</SentencePart>&nbsp;
              <SentencePart type="main-verb">drive</SentencePart>&nbsp;
              <SentencePart type="complement">to work</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>&nbsp;
              <SentencePart type="auxiliary">does</SentencePart>&nbsp;
              <SentencePart type="not">not</SentencePart>&nbsp;
              <SentencePart type="main-verb">eat</SentencePart>&nbsp;
              <SentencePart type="complement">meat</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>&nbsp;
              <SentencePart type="auxiliary">does</SentencePart>&nbsp;
              <SentencePart type="not">not</SentencePart>&nbsp;
              <SentencePart type="main-verb">call</SentencePart>&nbsp;
              <SentencePart type="complement">often</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The dog</SentencePart>&nbsp;
              <SentencePart type="auxiliary">does</SentencePart>&nbsp;
              <SentencePart type="not">not</SentencePart>&nbsp;
              <SentencePart type="main-verb">bark</SentencePart>&nbsp;
              <SentencePart type="complement">at night</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">I</SentencePart>&nbsp;
              <SentencePart type="auxiliary">don't</SentencePart>&nbsp;
              <SentencePart type="main-verb">drink</SentencePart>&nbsp;
              <SentencePart type="complement">tea</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">You</SentencePart>&nbsp;
              <SentencePart type="auxiliary">don't</SentencePart>&nbsp;
              <SentencePart type="main-verb">study</SentencePart>&nbsp;
              <SentencePart type="complement">French</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">He</SentencePart>&nbsp;
              <SentencePart type="auxiliary">doesn't</SentencePart>&nbsp;
              <SentencePart type="main-verb">swim</SentencePart>&nbsp;
              <SentencePart type="complement">well</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">She</SentencePart>&nbsp;
              <SentencePart type="auxiliary">doesn't</SentencePart>&nbsp;
              <SentencePart type="main-verb">play</SentencePart>&nbsp;
              <SentencePart type="complement">the piano</SentencePart>.
            </li>
            <li>
              <SentencePart type="subject">The children</SentencePart>&nbsp;
              <SentencePart type="auxiliary">don't</SentencePart>&nbsp;
              <SentencePart type="main-verb">watch</SentencePart>&nbsp;
              <SentencePart type="complement">TV</SentencePart>&nbsp;
              <SentencePart type="complement">after dinner</SentencePart>.
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Yes/No Questions</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">I</SentencePart>&nbsp;
              <SentencePart type="main-verb">need</SentencePart>&nbsp;
              <SentencePart type="complement">a ticket</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">you</SentencePart>&nbsp;
              <SentencePart type="main-verb">know</SentencePart>&nbsp;
              <SentencePart type="complement">the answer</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>&nbsp;
              <SentencePart type="subject">he</SentencePart>&nbsp;
              <SentencePart type="main-verb">play</SentencePart>&nbsp;
              <SentencePart type="complement">guitar</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>&nbsp;
              <SentencePart type="subject">she</SentencePart>&nbsp;
              <SentencePart type="main-verb">work</SentencePart>&nbsp;
              <SentencePart type="complement">here</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">they</SentencePart>&nbsp;
              <SentencePart type="main-verb">speak</SentencePart>&nbsp;
              <SentencePart type="complement">English</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">we</SentencePart>&nbsp;
              <SentencePart type="main-verb">have</SentencePart>&nbsp;
              <SentencePart type="complement">time</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>&nbsp;
              <SentencePart type="subject">it</SentencePart>&nbsp;
              <SentencePart type="main-verb">open</SentencePart>&nbsp;
              <SentencePart type="complement">today</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">birds</SentencePart>&nbsp;
              <SentencePart type="main-verb">migrate</SentencePart>&nbsp;
              <SentencePart type="complement">in autumn</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Do</SentencePart>&nbsp;
              <SentencePart type="subject">students</SentencePart>&nbsp;
              <SentencePart type="main-verb">study</SentencePart>&nbsp;
              <SentencePart type="complement">hard</SentencePart>?
            </li>
            <li>
              <SentencePart type="auxiliary">Does</SentencePart>&nbsp;
              <SentencePart type="subject">your brother</SentencePart>&nbsp;
              <SentencePart type="main-verb">live</SentencePart>&nbsp;
              <SentencePart type="complement">nearby</SentencePart>?
            </li>
          </ol>
        </section>

        <section class="bg-white p-6 rounded-xl shadow-md examples-card border-emerald-500">
          <h3 class="font-bold text-emerald-700 mb-2">Question Words</h3>
          <ol class="list-decimal list-inside space-y-2 text-slate-700">
            <li>
              <SentencePart type="question-word">Where</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">you</SentencePart>&nbsp;
              <SentencePart type="main-verb">work</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">What</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">they</SentencePart>&nbsp;
              <SentencePart type="main-verb">eat</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">When</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">classes</SentencePart>&nbsp;
              <SentencePart type="main-verb">start</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">Why</SentencePart>&nbsp;
              <SentencePart type="auxiliary">does</SentencePart>&nbsp;
              <SentencePart type="subject">she</SentencePart>&nbsp;
              <SentencePart type="main-verb">smile</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">How</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">you</SentencePart>&nbsp;
              <SentencePart type="main-verb">make</SentencePart>&nbsp;
              <SentencePart type="complement">coffee</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">Which</SentencePart>&nbsp;
              <SentencePart type="complement">book</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">you</SentencePart>&nbsp;
              <SentencePart type="main-verb">recommend</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">Who</SentencePart>&nbsp;
              <SentencePart type="auxiliary">teaches</SentencePart>&nbsp;
              <SentencePart type="subject">this class</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">Who</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">you</SentencePart>&nbsp;
              <SentencePart type="main-verb">see</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">How often</SentencePart>&nbsp;
              <SentencePart type="auxiliary">do</SentencePart>&nbsp;
              <SentencePart type="subject">they</SentencePart>&nbsp;
              <SentencePart type="main-verb">visit</SentencePart>?
            </li>
            <li>
              <SentencePart type="question-word">What time</SentencePart>&nbsp;
              <SentencePart type="auxiliary">does</SentencePart>&nbsp;
              <SentencePart type="subject">the train</SentencePart>&nbsp;
              <SentencePart type="main-verb">leave</SentencePart>?
            </li>
          </ol>
        </section>
      </main>

      <AppFooter />
    </div>
  </div>
</template>

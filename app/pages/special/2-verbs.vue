<script setup lang="ts">
// This page describes the difference between Infinitive and Gerund
useSeoMeta({
  title: 'Infinitive vs Gerund',
  description: 'Key differences between the infinitive and the gerund in English.'
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <PageTitle 
        title="Infinitive vs Gerund" 
        description="Key differences between the infinitive and the gerund in English." 
      />

      <div class="mb-8 flex justify-between items-center">
        <NuxtLink to="/" class="text-blue-600 hover:underline inline-flex items-center gap-2 font-medium">
          <span>&larr;</span> Back to Home
        </NuxtLink>
        <div class="text-xs text-slate-400 uppercase tracking-widest font-bold">Grammar Guide</div>
      </div>

      <main class="space-y-8">
        <!-- Introduction -->
        <section class="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 prose prose-slate max-w-none">
          <p class="text-lg leading-relaxed text-slate-700">
            In English, we use the <strong class="text-blue-600">infinitive (to + verb)</strong> when talking about intention, purpose, or the future, and we use the <strong class="text-emerald-600">gerund (verb + ing)</strong> when the verb functions as a noun or describes an action in progress. The choice depends on the main verb and, in some cases, changes the meaning.
          </p>
        </section>

        <div class="grid gap-8 md:grid-cols-2">
          <!-- Infinitive Section -->
          <section class="bg-white p-6 rounded-2xl shadow-md border-t-8 border-blue-500 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <span class="text-6-xl font-black">TO</span>
            </div>
            <h2 class="text-2xl font-bold text-blue-700 mb-6 flex items-center gap-3">
              <span class="p-2 bg-blue-50 rounded-lg text-blue-600">🔹</span> 
              Infinitive (to + verb)
            </h2>
            <ul class="space-y-6 text-slate-700">
              <li class="group">
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                   Used to express intention, purpose, or desire.
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                   Example: 
                   <SentencePart type="subject">I</SentencePart>
                   <SentencePart type="main-verb">want</SentencePart>
                   <SentencePart type="second-verb">to learn</SentencePart>
                   <SentencePart type="complement">English</SentencePart>.
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                   After certain verbs:
                </div>
                <div class="mt-2 flex flex-wrap gap-2">
                  <span v-for="w in ['want', 'need', 'decide', 'plan', 'hope', 'promise']" :key="w" class="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-sm font-medium border border-blue-100">{{ w }}</span>
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                   After adjectives:
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                  <SentencePart type="subject">It</SentencePart>'s
                  <SentencePart type="complement">important</SentencePart>
                  <SentencePart type="second-verb">to study</SentencePart>.
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                   After nouns:
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                  <SentencePart type="subject">I</SentencePart>
                  <SentencePart type="main-verb">have</SentencePart>
                  a <span class="font-bold text-slate-800 underline decoration-blue-200 underline-offset-4">plan</span>
                  <SentencePart type="second-verb">to travel</SentencePart>.
                </div>
              </li>
            </ul>
            <div class="mt-8 p-4 bg-gradient-to-br from-blue-50 to-white rounded-xl border border-blue-100 shadow-sm">
              <span class="block font-bold text-blue-800 mb-1">💡 Proactive or Future-Oriented</span>
              <p class="text-sm text-blue-700 leading-relaxed">It focus on something you want to do, plan to do, or need to do in the future.</p>
            </div>
          </section>

          <!-- Gerund Section -->
          <section class="bg-white p-6 rounded-2xl shadow-md border-t-8 border-emerald-500 relative overflow-hidden">
            <div class="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <span class="text-6xl font-black">-ING</span>
            </div>
            <h2 class="text-2xl font-bold text-emerald-700 mb-6 flex items-center gap-3">
              <span class="p-2 bg-emerald-50 rounded-lg text-emerald-600">🔹</span> 
              Gerund (verb + ing)
            </h2>
            <ul class="space-y-6 text-slate-700">
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                   Used as a noun (the action itself).
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                  Example: 
                  <SentencePart type="main-verb">Reading</SentencePart>
                  <SentencePart type="auxiliary">is</SentencePart>
                  <SentencePart type="complement">fun</SentencePart>.
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                   After certain verbs:
                </div>
                <div class="mt-2 flex flex-wrap gap-2">
                  <span v-for="w in ['enjoy', 'avoid', 'suggest', 'finish', 'keep', 'consider']" :key="w" class="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-sm font-medium border border-emerald-100">{{ w }}</span>
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                   After prepositions:
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                  <SentencePart type="subject">I</SentencePart>'m
                  <SentencePart type="complement">interested in</SentencePart>
                  <SentencePart type="main-verb">learning</SentencePart>
                  <SentencePart type="complement">English</SentencePart>.
                </div>
              </li>
              <li>
                <div class="font-bold flex items-center gap-2">
                   <div class="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                   As the subject or object of a sentence:
                </div>
                <div class="mt-2 pl-4 py-2 border-l-2 border-slate-50 italic text-slate-600">
                  <SentencePart type="main-verb">Swimming</SentencePart>
                  <SentencePart type="auxiliary">is</SentencePart>
                  <SentencePart type="complement">healthy</SentencePart>.
                </div>
              </li>
            </ul>
            <div class="mt-8 p-4 bg-gradient-to-br from-emerald-50 to-white rounded-xl border border-emerald-100 shadow-sm">
              <span class="block font-bold text-emerald-800 mb-1">💡 Real or Present</span>
              <p class="text-sm text-emerald-700 leading-relaxed">It describes the action as an activity, habit, or a present fact.</p>
            </div>
          </section>
        </div>

        <!-- Comparison Table -->
        <section class="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
          <div class="bg-slate-800 p-6">
            <h2 class="text-2xl font-bold text-white flex items-center gap-3">
              <span>📊</span> Comparison Table
            </h2>
            <p class="text-slate-400 text-sm mt-1">Side-by-side look at how they differ across contexts.</p>
          </div>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-200">
                  <th class="p-4 font-bold text-slate-700 border-r border-slate-100">Usage</th>
                  <th class="p-4 font-bold text-blue-700 border-r border-slate-100">Infinitive (to + verb)</th>
                  <th class="p-4 font-bold text-emerald-700">Gerund (verb + ing)</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100">
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">Intention/purpose</td>
                  <td class="p-4 italic text-slate-500 border-r border-slate-100">I want to travel.</td>
                  <td class="p-4 text-center text-slate-300">—</td>
                </tr>
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">After certain verbs</td>
                  <td class="p-4 italic text-slate-500 border-r border-slate-100">She decided to study.</td>
                  <td class="p-4 italic text-slate-500">He enjoys reading.</td>
                </tr>
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">After adjectives</td>
                  <td class="p-4 italic text-slate-500 border-r border-slate-100">It's hard to explain.</td>
                  <td class="p-4 text-center text-slate-300">—</td>
                </tr>
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">After nouns</td>
                  <td class="p-4 italic text-slate-500 border-r border-slate-100">I have a plan to work.</td>
                  <td class="p-4 text-center text-slate-300">—</td>
                </tr>
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">As a subject</td>
                  <td class="p-4 text-center text-slate-300 border-r border-slate-100">—</td>
                  <td class="p-4 italic text-slate-500">Swimming is fun.</td>
                </tr>
                <tr class="hover:bg-slate-50 transition-colors">
                  <td class="p-4 font-semibold text-slate-600 border-r border-slate-100 bg-slate-50/30">After prepositions</td>
                  <td class="p-4 text-center text-slate-300 border-r border-slate-100">—</td>
                  <td class="p-4 italic text-slate-500">I'm good at cooking.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <!-- Meaning Change Section -->
        <section class="bg-white p-6 rounded-2xl shadow-md border-t-8 border-orange-500 overflow-hidden relative">
          <div class="absolute -top-12 -right-12 w-32 h-32 bg-orange-50 rounded-full opacity-50 blur-3xl"></div>
          <h2 class="text-2xl font-bold text-orange-700 mb-6 flex items-center gap-3">
            <span class="p-2 bg-orange-50 rounded-lg text-orange-600">⚠️</span>
            Meaning Changes
          </h2>
          <p class="text-slate-700 mb-8 leading-relaxed">Some verbs can be followed by either the infinitive or the gerund, but the meaning shifts significantly:</p>
          
          <div class="grid gap-6 md:grid-cols-3">
            <!-- Remember -->
            <div class="bg-orange-50/30 p-5 rounded-xl border border-orange-100 hover:shadow-sm transition-shadow">
              <h3 class="font-black text-slate-800 text-lg uppercase tracking-tight mb-4 border-b border-orange-200 pb-2">Remember</h3>
              <ul class="space-y-4 text-slate-700">
                <li>
                  <div class="font-bold text-blue-700 text-sm mb-1 uppercase tracking-wider italic">Infinitive:</div>
                  <div class="leading-relaxed">"I <span class="font-bold underline decoration-blue-300">remembered to call</span> her."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Future action/intention</div>
                </li>
                <li>
                  <div class="font-bold text-emerald-700 text-sm mb-1 uppercase tracking-wider italic">Gerund:</div>
                  <div class="leading-relaxed">"I <span class="font-bold underline decoration-emerald-300">remember calling</span> her."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Past action / memory</div>
                </li>
              </ul>
            </div>

            <!-- Stop -->
            <div class="bg-orange-50/30 p-5 rounded-xl border border-orange-100 hover:shadow-sm transition-shadow">
              <h3 class="font-black text-slate-800 text-lg uppercase tracking-tight mb-4 border-b border-orange-200 pb-2">Stop</h3>
              <ul class="space-y-4 text-slate-700">
                <li>
                  <div class="font-bold text-blue-700 text-sm mb-1 uppercase tracking-wider italic">Infinitive:</div>
                  <div class="leading-relaxed">"He <span class="font-bold underline decoration-blue-300">stopped to smoke</span>."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Interrupted action to do this</div>
                </li>
                <li>
                  <div class="font-bold text-emerald-700 text-sm mb-1 uppercase tracking-wider italic">Gerund:</div>
                  <div class="leading-relaxed">"He <span class="font-bold underline decoration-emerald-300">stopped smoking</span>."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Ended the habit</div>
                </li>
              </ul>
            </div>

            <!-- Try -->
            <div class="bg-orange-50/30 p-5 rounded-xl border border-orange-100 hover:shadow-sm transition-shadow">
              <h3 class="font-black text-slate-800 text-lg uppercase tracking-tight mb-4 border-b border-orange-200 pb-2">Try</h3>
              <ul class="space-y-4 text-slate-700">
                <li>
                  <div class="font-bold text-blue-700 text-sm mb-1 uppercase tracking-wider italic">Infinitive:</div>
                  <div class="leading-relaxed">"<span class="font-bold underline decoration-blue-300">Try to open</span> the door."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Make the effort</div>
                </li>
                <li>
                  <div class="font-bold text-emerald-700 text-sm mb-1 uppercase tracking-wider italic">Gerund:</div>
                  <div class="leading-relaxed">"<span class="font-bold underline decoration-emerald-300">Try opening</span> the door."</div>
                  <div class="text-[10px] text-slate-500 mt-1 uppercase font-bold">Test if it works / experiment</div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <!-- Conclusion -->
        <section class="bg-gradient-to-r from-yellow-50 to-orange-50 p-8 rounded-2xl border border-yellow-100 shadow-sm text-center">
          <h2 class="text-2xl font-bold text-yellow-800 mb-4 flex items-center justify-center gap-2">
            <span>✅</span> Summary
          </h2>
          <div class="max-w-md mx-auto grid grid-cols-2 gap-4">
             <div class="bg-white/80 p-4 rounded-xl border border-yellow-100 shadow-sm">
                <div class="text-blue-600 font-black text-xl mb-1 uppercase">Infinitive</div>
                <div class="text-xs font-bold text-slate-500 uppercase tracking-widest">Intention / Future</div>
             </div>
             <div class="bg-white/80 p-4 rounded-xl border border-yellow-100 shadow-sm">
                <div class="text-emerald-600 font-black text-xl mb-1 uppercase">Gerund</div>
                <div class="text-xs font-bold text-slate-500 uppercase tracking-widest">Activity / Habit</div>
             </div>
          </div>
        </section>
      </main>
    </div>
  </div>
</template>

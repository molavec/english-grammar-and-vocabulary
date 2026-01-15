<script setup lang="ts">
const route = useRoute()
const type = computed(() => (route.query.type as string) || 'frequency')

interface Adverb {
  english: string
  spanish: string
  synonyms: string
  example: string
}

const titles: Record<string, { title: string; description: string }> = {
  'frequency': { title: 'Adverbs of Frequency', description: 'Adverbs describing how often something happens (e.g., always, never).' },
  'manner': { title: 'Adverbs of Manner', description: 'Adverbs describing how something happens (e.g., quickly, happily).' },
  'place': { title: 'Adverbs of Place', description: 'Adverbs describing where something happens (e.g., here, everywhere).' },
  'time': { title: 'Adverbs of Time', description: 'Adverbs describing when something happens (e.g., now, tomorrow).' },
  'degree': { title: 'Adverbs of Degree', description: 'Adverbs describing the intensity or degree (e.g., very, almost).' },
  'certainty': { title: 'Adverbs of Certainty', description: 'Adverbs describing the level of certainty (e.g., probably, definitely).' }
}

const pageInfo = computed(() => {
  const info = titles[type.value]
  return (info || titles['frequency']) as { title: string; description: string }
})

useSeoMeta({
  title: () => pageInfo.value.title,
  description: () => pageInfo.value.description
})

const adverbs = ref<Adverb[]>([])
const isLoading = ref(true)

const loadData = async (newType: string) => {
  isLoading.value = true
  try {
    let module;
    switch (newType) {
      case 'manner':
        module = await import('./data/manner.js')
        break
      case 'place':
        module = await import('./data/place.js')
        break
      case 'time':
        module = await import('./data/time.js')
        break
      case 'degree':
        module = await import('./data/degree.js')
        break
      case 'certainty':
        module = await import('./data/certainty.js')
        break
      case 'frequency':
      default:
        module = await import('./data/frequency.js')
    }
    adverbs.value = module.adverbs
  } catch (error) {
    console.error('Failed to load adverbs data:', error)
    adverbs.value = []
  } finally {
    isLoading.value = false
  }
}

// Initial load
onMounted(() => {
  loadData(type.value)
})

// Watch for type changes
watch(type, (newType) => {
  loadData(newType)
})
</script>

<template>
  <div class="p-4 md:p-8">
    <div class="max-w-4xl mx-auto">
      <header class="mb-8">
        <PageTitle 
          :title="pageInfo.title" 
          :description="pageInfo.description" 
        />
        <NuxtLink to="/" class="text-blue-600 hover:underline mb-4 inline-block">&larr; Back to Home</NuxtLink>
        
        <!-- Category Navigation -->
        <div class="flex flex-wrap gap-2 mt-4">
          <NuxtLink 
            v-for="(info, key) in titles" 
            :key="key"
            :to="{ path: '/adverbs', query: { type: key } }"
            class="px-3 py-1.5 rounded-full text-sm font-medium transition-colors"
            :class="type === key ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'"
          >
            {{ info.title.replace('Adverbs of ', '') }}
          </NuxtLink>
        </div>
      </header>

      <div v-if="isLoading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>

      <div v-else class="bg-white rounded-xl shadow-md overflow-hidden animate-in fade-in duration-500">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Adverb</th>
                <th class="px-6 py-4">Traducción</th>
                <th class="px-6 py-4">Synonyms</th>
                <th class="px-6 py-4">Example</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="adv in adverbs" :key="adv.english" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ adv.english }}</td>
                <td class="px-6 py-4">{{ adv.spanish }}</td>
                <td class="px-6 py-4 italic text-slate-500">{{ adv.synonyms }}</td>
                <td class="px-6 py-4">{{ adv.example }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${adv.english}. ${adv.example}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div v-if="!isLoading && adverbs.length === 0" class="text-center py-12 text-slate-500">
        No adverbs found for this category.
      </div>
    </div>
  </div>
</template>


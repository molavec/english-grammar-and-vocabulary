
<script setup lang="ts">
const route = useRoute()
const type = computed(() => (route.query.type as string) || 'commons')

interface Noun {
  english: string
  spanish: string
  synonyms: string
  example: string
}

const titles: Record<string, { title: string; description: string }> = {
  'commons': { title: 'Common Nouns', description: 'Most common English nouns with translations and synonyms.' },
  'marketing': { title: 'Marketing Nouns', description: 'English nouns related to marketing, business, and strategy.' },
  'body-parts': { title: 'Body Parts Nouns', description: 'List of English nouns related to body parts with translations.' },
  'food-cook': { title: 'Food & Cooking Nouns', description: 'English nouns related to food, ingredients, and cooking.' }
}

const pageInfo = computed(() => {
  const info = titles[type.value]
  return (info || titles['commons']) as { title: string; description: string }
})

useSeoMeta({
  title: () => pageInfo.value.title,
  description: () => pageInfo.value.description
})

const nouns = ref<Noun[]>([])
const isLoading = ref(true)

const loadData = async (newType: string) => {
  isLoading.value = true
  try {
    let module;
    switch (newType) {
      case 'marketing':
        module = await import('./data/marketing.js')
        break
      case 'body-parts':
        module = await import('./data/body_parts.js')
        break
      case 'food-cook':
        module = await import('./data/food_cook.js')
        break
      default:
        module = await import('./data/commons.js')
    }
    nouns.value = module.nouns
  } catch (error) {
    console.error('Failed to load nouns data:', error)
    nouns.value = []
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
      </header>

      <div v-if="isLoading" class="flex justify-center py-12">
        <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>

      <div v-else class="bg-white rounded-xl shadow-md overflow-hidden animate-in fade-in duration-500">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-sm text-slate-600">
            <thead class="bg-slate-50 text-slate-900 uppercase font-bold">
              <tr>
                <th class="px-6 py-4">Noun</th>
                <th class="px-6 py-4">Traducción</th>
                <th class="px-6 py-4">Synonyms</th>
                <th class="px-6 py-4">Example</th>
                <th class="px-6 py-4 text-center">Audio</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              <tr v-for="noun in nouns" :key="noun.english" class="hover:bg-slate-50 transition-colors">
                <td class="px-6 py-4 font-medium text-slate-900">{{ noun.english }}</td>
                <td class="px-6 py-4">{{ noun.spanish }}</td>
                <td class="px-6 py-4 italic">{{ noun.synonyms }}</td>
                <td class="px-6 py-4">{{ noun.example }}</td>
                <td class="px-6 py-4 text-center">
                  <TranslateIcon :translateText="`${noun.english}. ${noun.example}`" />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <div v-if="!isLoading && nouns.length === 0" class="text-center py-12 text-slate-500">
        No nouns found for this category.
      </div>
    </div>
  </div>
</template>

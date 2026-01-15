<script setup lang="ts">
defineProps<{
  title: string
  description?: string
  borderColorClass: string
  titleColorClass: string
}>()
</script>

<template>
  <section :class="['print-no-break bg-white p-6 rounded-xl shadow-md category-card border-t-8', borderColorClass]">
    <h2 :class="['text-2xl font-bold mb-4', titleColorClass]">{{ title }}</h2>
    <p class="mb-4 text-slate-600">{{ description }}</p>
    <ul class="list-disc list-inside space-y-2 text-slate-700">
      <slot />
    </ul>
  </section>
</template>

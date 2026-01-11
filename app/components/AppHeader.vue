<script setup lang="ts">
defineProps<{
  title: string
  description: string
}>()
</script>

<template>
  <header class="text-center mb-8">
    <h1 class="text-3xl font-extrabold text-slate-900 mb-2">{{ title }}</h1>
    <p class="text-sm text-slate-500">{{ description }}</p>
  </header>
</template>


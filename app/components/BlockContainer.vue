<script setup lang="ts">
  const props = defineProps<{
    borderColor?: string,
  }>()
</script>

<template>
  <div :class="['tense-card bg-white p-5 rounded-xl shadow-md border-t-8', `${props.borderColor ?? 'border-gray-500'}`]">
  <!-- <div :class="['tense-card bg-white p-5 rounded-xl shadow-md border-t-8 border-green-700']"> -->
    <slot />
  </div>
</template>

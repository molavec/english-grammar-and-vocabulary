<script setup lang="ts">
  const props = defineProps<{
    borderColor?: string,
  }>()
</script>

<template>
  <div :class="['print-no-break tense-card bg-white p-5 rounded-xl shadow-md border-t-8', props.borderColor || 'border-gray-500']">
    <slot />
  </div>
</template>

<template>
  <span :class="['sentence-part', partClass]">
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  type: 'subject' | 'auxiliary' | 'not' | 'main-verb' | 'complement' | 'second-verb' | 'question-word'
}>()

const partClass = computed(() => props.type)
</script>

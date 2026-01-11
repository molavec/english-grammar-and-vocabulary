<template>
  <span :class="partClass">
    <slot />
  </span>
</template>

<script setup lang="ts">
const props = defineProps<{
  type: 'subject' | 'auxiliary' | 'not' | 'main-verb' | 'complement'
}>()

const partClass = computed(() => props.type)
</script>

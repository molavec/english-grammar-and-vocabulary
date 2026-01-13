<script setup>
import packageJson from '../../package.json'

const version = packageJson.version
</script>


<template>
  <span class="text-slate-500 text-xs">
    v{{ version }}
  </span>
</template>


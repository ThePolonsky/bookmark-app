<script setup lang="ts">
const { color = 'var(--color-bg)', size = 20 } = defineProps<{ color?: string; size?: number }>();
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 24 24">
    <g fill="none" :stroke="color" stroke-linecap="round" stroke-width="2">
      <path
        d="m12 17l-1.5 1.5a3.536 3.536 0 0 1-5 0v0a3.536 3.536 0 0 1 0-5l3-3a3.536 3.536 0 0 1 5 0v0"
      />
      <path
        d="m12 7l1.5-1.5a3.536 3.536 0 0 1 5 0v0a3.536 3.536 0 0 1 0 5l-3 3a3.536 3.536 0 0 1-5 0v0"
      />
    </g>
  </svg>
</template>

<style scoped></style>

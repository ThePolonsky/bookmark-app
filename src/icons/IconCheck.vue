<script setup lang="ts">
const { color = 'var(--color-bg)', size = 20 } = defineProps<{ color?: string; size?: number }>();
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 24 24">
    <path
      fill="none"
      :stroke="color"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
      d="m5 14l4 4L19 8"
    />
  </svg>
</template>

<style scoped></style>

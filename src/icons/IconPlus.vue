<script setup lang="ts">
const { color = 'var(--color-bg)', size = 20 } = defineProps<{
  color?: string;
  size?: number;
}>();
</script>

<template>
  <svg xmlns="http://www.w3.org/2000/svg" :width="size" :height="size" viewBox="0 0 24 24">
    <path
      fill="none"
      :stroke="color"
      stroke-linecap="round"
      stroke-width="2"
      d="M12 19V5m7 7H5"
    />
  </svg>
</template>

<style scoped></style>

<script setup lang="ts">
const {size = 32} = defineProps<{size?: number}>();
</script>

<template>
  <button class="button-icon" :style="{ width: `${size}px`, height: `${size}px` }">
    <slot />
  </button>
</template>

<style scoped>
.button-icon {
  border: none;
  background: var(--color-fg);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: var(--transition-hover);
  cursor: pointer;
}

.button-icon:hover {
  background: var(--color-hover);
  scale: 1.05;
}

.button-icon:active {
  scale: 1;
}
</style>

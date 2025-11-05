<script setup lang="ts">
const { color = 'var(--color-fg)', size = 20 } = defineProps<{
  color?: string;
  size?: number;
}>();
</script>

<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    :style="{ scale: size / 20 }"
    viewBox="0 0 24 24"
  >
    <g
      :fill="color"
      stroke="currentColor"
      stroke-dasharray="20"
      stroke-dashoffset="20"
      stroke-linecap="round"
      stroke-linejoin="round"
      stroke-width="2"
    >
      <path d="M6 19v-1c0 -2.21 1.79 -4 4 -4h4c2.21 0 4 1.79 4 4v1">
        <animate :fill="color" attributeName="stroke-dashoffset" dur="0.2s" values="20;0" />
      </path>
      <path
        d="M12 11c-1.66 0 -3 -1.34 -3 -3c0 -1.66 1.34 -3 3 -3c1.66 0 3 1.34 3 3c0 1.66 -1.34 3 -3 3Z"
      >
        <animate
          :fill="color"
          attributeName="stroke-dashoffset"
          begin="0.2s"
          dur="0.2s"
          values="20;0"
        />
      </path>
    </g>
  </svg>
</template>

<style scoped></style>

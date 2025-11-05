<script setup lang="ts">
import { onMounted, useTemplateRef } from 'vue'

const data = defineModel<string>();
const { isFocused = false } = defineProps<{ isFocused?: boolean }>();

const input = useTemplateRef('input');

onMounted(() => {
  if (isFocused && input.value) {
    input.value.focus();
  }
});
</script>

<template>
  <input class="input-string" v-model="data" ref='input'/>
</template>

<style scoped>
.input-string {
  border: none;
  border-bottom: 1px solid var(--color-fg);
  outline: none;
  font-size: 24px;
  font-weight: 500;
}
</style>

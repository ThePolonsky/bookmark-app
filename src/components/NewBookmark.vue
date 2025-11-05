<script setup lang="ts">
import ButtonIcon from '@/components/ButtonIcon.vue';
import IconPlus from '@/icons/IconPlus.vue';
import { ref } from 'vue';
import IconCheck from '@/icons/IconCheck.vue';

const isEdit = ref(false);
const linkInput = ref('');
</script>

<template>
  <div class="new-bookmark--btn">
    <ButtonIcon @click="() => isEdit = !isEdit" v-if="!isEdit" :size=48 >
      <IconPlus :size='28' />
    </ButtonIcon>
    <div v-else class="new-bookmark--input">
      <input type="text" v-model="linkInput">
      <ButtonIcon >
        <IconCheck :size="14"/>
      </ButtonIcon>
    </div>
  </div>
</template>

<style scoped>
.new-bookmark--btn {
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 30px;
  border: 1px dotted var(--color-fg);
  width: 314px;
  height: 337px;
  padding: 25px;
}

.new-bookmark--input {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 24px;
}

.new-bookmark--input input {
  width: 208px;
  border: none;
  border-bottom: 1px solid var(--color-fg);
  outline: none;
  font-size: 16px;
}
</style>

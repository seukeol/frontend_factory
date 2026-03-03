<template>
  <input type="number" v-model.number="amount" placeholder="Completed" />
  <button @click="submit">Отправить</button>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const emit = defineEmits(['submit']);
const amount = ref(0);

const submit = () => {
  if (amount.value > 0) emit('submit', amount.value);
};
</script>

<style scoped>
input {
  width: 60px;
  padding: 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 8px;
}

button {
  padding: 4px 8px;
  background-color: #48bb78;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #38a169;
}
</style>
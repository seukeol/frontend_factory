<template>
  <form @submit.prevent="submit">
    <input v-model="login" placeholder="Login" />
    <input v-model="password" type="password" placeholder="Password" />
    <button type="submit">Войти</button>
  </form>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const emit = defineEmits(['login']);
const login = ref('');
const password = ref('');

const submit = () => {
  emit('login', { login: login.value, password: password.value });
};
</script>

<style scoped>
form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  max-width: 320px;
}

input {
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 8px;
  border: none;
  border-radius: 4px;
  background-color: #3490dc;
  color: white;
  cursor: pointer;
}

button:hover {
  background-color: #2779bd;
}
</style>
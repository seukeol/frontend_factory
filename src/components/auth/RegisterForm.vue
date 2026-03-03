<template>
  <form @submit.prevent="submit">
    <input v-model="name" placeholder="Name" />
    <input v-model="login" placeholder="Login" />
    <input v-model="password" type="password" placeholder="Password" />
    <input v-model="section_id" placeholder="Workshop" />
    <input v-model="group_name" placeholder="Group Name" />
    <button type="submit">Зарегистрироваться</button>
  </form>
</template>

<script setup>
import { ref, defineEmits } from 'vue';

const emit = defineEmits(['register']);
const name = ref('');
const login = ref('');
const password = ref('');
const section_id = ref('');
const group_name = ref('');

const submit = () => {
  emit('register', { login: login.value, password: password.value,  name: name.value,  section_id: section_id.value, group_name: group_name.value });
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
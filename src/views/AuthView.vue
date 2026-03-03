<template>
  <div class="auth-container">
    <div class="tabs">
      <button :class="{ active: isLogin }" @click="isLogin = true">Login</button>
      <button :class="{ active: !isLogin }" @click="isLogin = false">Register</button>
    </div>

    <div class="form-wrapper">
      <LoginForm v-if="isLogin" @login="onLogin" />
      <RegisterForm v-else @register="onRegister" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/authStore';
import { useRouter } from 'vue-router';
import LoginForm from '../components/auth/LoginForm.vue';
import RegisterForm from '../components/auth/RegisterForm.vue';

const authStore = useAuthStore();
const router = useRouter();
const isLogin = ref(true);

const onLogin = async (credentials) => {
  try {
    await authStore.login(credentials);
    router.push('/tasks');
  } catch (err) {
    alert(err.response?.data?.message || 'Login failed');
  }
};

const onRegister = async (data) => {
  try {
    await authStore.register(data);
    alert('Registered successfully!');
    router.push('/auth');
  } catch (err) {
    alert(err.response?.data?.message || 'Registration failed');
  }
};
</script>

<style scoped>
.auth-container {
  max-width: 400px;
  margin: 60px auto;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  background-color: #fff;
}

.tabs {
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
}

.tabs button {
  flex: 1;
  padding: 10px 0;
  border: none;
  background: none;
  cursor: pointer;
  font-weight: bold;
  color: #555;
}

.tabs button.active {
  border-bottom: 2px solid #3490dc;
  color: #3490dc;
}

.form-wrapper {
  display: flex;
  justify-content: center;
}
</style>
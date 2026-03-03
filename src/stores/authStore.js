import { defineStore } from 'pinia';
import { ref } from 'vue';
import authService from '../services/authService';
// avoid name collision with store method below
import { saveToStorage, loadFromStorage as loadFromStorageUtil } from '../utils/storage';

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null);
  const token = ref(null);
  const tokenType = ref(null); // e.g. bearer
  const isAuthenticated = ref(false);

  const register = async (data) => {
    await authService.register(data);
  };

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    // some APIs wrap payload inside a `data` key, others return directly
    const payload = response?.data ?? response;
    console.log('authStore.login payload', payload);

    // normalise common JWT fields
    token.value =
      payload.access_token ??
      payload.token ??
      payload.jwt;
    tokenType.value = payload.token_type ?? null;
    user.value = payload.user ?? null;

    isAuthenticated.value = !!token.value;

    saveToStorage({ user: user.value, token: token.value, tokenType: tokenType.value });
  };

  const logout = () => {
    user.value = null;
    token.value = null;
    isAuthenticated.value = false;
    localStorage.removeItem('auth');
  };

  // use the aliased util so we don't recurse
  const loadFromStorage = () => {
    const stored = loadFromStorageUtil();
    if (stored?.token) {
      token.value = stored.token;
      tokenType.value = stored.tokenType ?? null;
      user.value = stored.user;
      isAuthenticated.value = true;
    }
  };

  return { user, token, tokenType, isAuthenticated, register, login, logout, loadFromStorage };
});
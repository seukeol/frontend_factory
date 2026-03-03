import { createRouter, createWebHistory } from 'vue-router';
import AuthView from '../views/AuthView.vue';
import TasksView from '../views/TasksView.vue';
import { useAuthStore } from '../stores/authStore';

const routes = [
  { path: '/auth', component: AuthView },
  { path: '/tasks', component: TasksView },
  { path: '/', redirect: '/auth' },
  { path: '/:pathMatch(.*)*', redirect: '/auth' }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  authStore.loadFromStorage();
  console.log('[router guard] to=', to.path, 'authenticated=', authStore.isAuthenticated);

  if (to.path !== '/auth' && !authStore.isAuthenticated) {
    next('/auth');
  } else if (to.path === '/auth' && authStore.isAuthenticated) {
    next('/tasks');
  } else {
    next();
  }
});

export default router;
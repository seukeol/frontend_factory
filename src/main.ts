import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import './assets/styles.css';
// make sure the import resolves correctly; if you rename the router file to .ts
// update this path to './router/index.ts' or include the extension explicitly.
import router from './router';

console.log('router instance in main.ts', router);

const app = createApp(App);

app.use(createPinia());
app.use(router);

// grab stored auth info early so axios interceptor can see the token
import { useAuthStore } from './stores/authStore';
const authStore = useAuthStore();
authStore.loadFromStorage();

app.mount('#app');
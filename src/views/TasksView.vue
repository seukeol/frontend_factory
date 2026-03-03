<template>
  <div class="tasks-view">
    <header class="header">
      <h1>Задачи</h1>
      <button class="logout" @click="logout">Logout</button>
    </header>
    <div class="debug-count">Tasks count: {{ tasksStore.tasks.length }}</div>
    <TasksList :tasks="tasksStore.tasks" @update-task="tasksStore.updateTaskProgress" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useTasksStore } from '../stores/tasksStore';
import { useAuthStore } from '../stores/authStore';
import TasksList from '../components/tasks/TasksList.vue';

const tasksStore = useTasksStore();
const authStore = useAuthStore();

// directly reference store properties to avoid stale refs after HMR
onMounted(() => {
  tasksStore.fetchTasks();
});



const logout = () => {
  authStore.logout();
};
</script>

<style scoped>
.tasks-view {
  max-width: 600px;
  margin: 40px auto;
  padding: 0 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

h1 {
  font-size: 2rem;
  color: #333;
  margin: 0;
}

button.logout {
  padding: 6px 12px;
  background-color: #e53e3e;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button.logout:hover {
  background-color: #c53030;
}
</style>
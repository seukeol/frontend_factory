import { defineStore } from 'pinia';
import { ref } from 'vue';
import tasksService from '../services/tasksService';

export const useTasksStore = defineStore('tasks', () => {
  const tasks = ref([]);
  const loading = ref(false);

  const normalize = (t) => {
    // server response fields: good_article, amount_done, amount_needed, result, etc.
    const total = t.amount_needed ?? t.total ?? 0;
    const done = t.amount_done ?? 0;
    return {
      ...t,
      title: t.good_article || t.title || '',
      total,
      done,
      remaining: total - done,
    };
  };

  const fetchTasks = async () => {
    loading.value = true;
    const data = await tasksService.getTasks();
    console.log('tasksStore.fetchTasks raw data', data);
    const normalized = Array.isArray(data) ? data.map(normalize) : [];
    console.log('tasksStore.fetchTasks normalized', normalized);
    tasks.value = normalized;
    console.log('tasksStore.fetchTasks after assignment tasks.value', tasks.value);
    loading.value = false;
  };

  const updateTaskProgress = async (taskId, amount, amount_needed) => {
    // build TaskEdit object; server expects POST payload
    const index = tasks.value.findIndex(t => t.id === taskId);
    const edit = { id: taskId, amount_done: amount, amount_needed: amount_needed }; 
    const updated = await tasksService.updateTask(edit);
    const updatedTask = normalize(updated);
    if (index !== -1) tasks.value[index] = updatedTask;
  };

  return { tasks, loading, fetchTasks, updateTaskProgress };
});
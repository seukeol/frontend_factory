<template>
  <ul>
    <TaskItem v-for="task in tasks" :key="task.id" :task="task" @update="onUpdate" />
  </ul>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import TaskItem from './TaskItem.vue';

const props = defineProps({ tasks: Array });
// emit specific name so parent component can catch it
const emit = defineEmits(['update-task']);

const onUpdate = (taskId, amount, amount_needed) => {
  emit('update-task', taskId, amount, amount_needed);
};
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

li + li {
  margin-top: 12px;
}
</style>
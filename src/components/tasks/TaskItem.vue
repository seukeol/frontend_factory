<template>
  <li>
    <div>{{ task.title }} - {{ task.done }}/{{ task.total }}</div>
    <TaskProgressInput @submit="submitProgress" />
  </li>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';
import TaskProgressInput from './TaskProgressInput.vue';

const props = defineProps({ task: Object });
const emit = defineEmits(['update']);



const submitProgress = (amount) => {
  emit('update', props.task.id, amount, props.task.total);
};
</script>

<style scoped>
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background-color: #fafafa;
}

li div {
  flex: 1;
  font-weight: 500;
  color: #333;
}
</style>
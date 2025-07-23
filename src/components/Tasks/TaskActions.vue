<!-- src/components/tasks/TaskActions.vue -->

<template>
  <div class="mt-2 flex gap-2">
    <button
      v-if="canEdit"
      class="text-blue-600 hover:underline"
      @click="$emit('edit', props.task)"
    >
      Edit
    </button>
    <button
      v-if="canEdit"
      class="text-red-600 hover:underline"
      @click="handleDelete"
    >
      Delete
    </button>
  </div>
</template>

<script setup>
import { useUserStore } from '../../stores/Users/UserStore';
import { useTaskStore } from '../../stores/Tasks/TaskStore';

const userStore = useUserStore();
const taskStore = useTaskStore();

const canEdit = ['admin', 'supervisor'].includes(userStore.users?.role);

const handleDelete = async () => {
  if (confirm('Are you sure you want to delete this task?')) {
    await taskStore.deleteTask(props.task.id);
  }
};
</script>

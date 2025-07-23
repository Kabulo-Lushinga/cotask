<template>
  <div class="bg-white shadow-md rounded-lg p-4 border hover:shadow-lg transition">
    <div class="flex justify-between items-center mb-2">
      <h3 class="text-lg font-semibold text-gray-800">{{ task.title }}</h3>
      <span
        :class="[
          'text-xs font-semibold px-2 py-1 rounded',
          task.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
        ]"
      >
        {{ task.completed ? 'Completed' : 'Pending' }}
      </span>
    </div>

    <p class="text-sm text-gray-600 mb-2">
      {{ task.description }}
    </p>

    <div class="text-sm text-gray-500 mb-1">
      <span class="font-medium">Due:</span> {{ formatDate(task.due_date) }}
    </div>

    <div v-if="task.assigned_to" class="text-sm text-gray-500">
      <span class="font-medium">Assigned to:</span> {{ task.assigned_to }}
    </div>

    <div class="flex justify-end gap-2 mt-4">
      <button
        @click="$emit('edit', task)"
        class="text-blue-600 text-sm hover:underline"
      >
        Edit
      </button>
      <button
        @click="$emit('delete', task)"
        class="text-red-600 text-sm hover:underline"
      >
        Delete
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const formatDate = (dateStr) => {
  const date = new Date(dateStr)
  return date.toLocaleDateString()
}
</script>

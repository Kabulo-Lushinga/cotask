<template>
  <div>
    <h2 class="text-xl font-bold text-gray-800 mb-2">All Tasks</h2>
    <ul class="space-y-4">
      <li
        v-for="task in tasks"
        :key="task.id"
        class="p-4 border border-gray-300 rounded-md bg-white shadow-sm"
      >
        <div class="flex justify-between items-start">
          <div>
            <h3 class="text-lg font-medium">{{ task.title }}</h3>
            <p class="text-gray-600">{{ task.description }}</p>
            <p class="text-sm text-gray-500">Due: {{ formatDate(task.due_date) }}</p>
            <p class="text-sm text-gray-500">Assigned to ID: {{ task.assigned_to }}</p>
          </div>

          <div class="flex gap-2">
            <button
              @click="editTask(task)"
              class="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
            >
              Edit
            </button>
            <button
              @click="deleteTask(task.id)"
              class="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore';
import { useToast } from 'vue-toastification'

const taskStore = useTaskStore()
const tasks = taskStore.filteredTasks
const toast = useToast()

const deleteTask = async (id) => {
  try {
    await taskStore.deleteTask(id)
    toast.success('Task deleted')
  } catch {
    toast.error('Failed to delete')
  }
}

const editTask = (task) => {
  taskStore.setTaskToEdit(task)
  // route to edit page or open modal
}

const formatDate = (date) => new Date(date).toLocaleDateString()

onMounted(() => {
  taskStore.fetchTasks()
})
</script>

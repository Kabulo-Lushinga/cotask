<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 overflow-y-auto p-6">
      <h2 class="text-xl font-bold text-gray-800 mb-4">My Tasks</h2>

      <!-- Show filtered tasks -->
      <ul v-if="filteredTasks.length" class="space-y-4">
        <li v-for="task in filteredTasks" :key="task.id" class="p-4 border rounded-md bg-white shadow-sm">
          <h3 class="font-bold  text-gray-900 text-base">{{ task.title }}</h3>
          <p class="text-sm text-gray-700">{{ task.description }}</p>
          <p class="text-sm text-gray-600">Status: {{ task.status }}</p>
          <p class="text-xs text-gray-500">Due: {{ formatDate(task.due_date) }}</p>
        </li>
      </ul>

      <p v-else class="text-gray-500">You have no assigned tasks today.</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed, watch } from 'vue'
import { toRaw } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useTaskStore } from '@/stores/Tasks/TaskStore'
import { useAuthStore } from '@/stores/Auth/AuthStore'

const taskStore = useTaskStore()
const authStore = useAuthStore()

// Filter based on logged-in user role
const filteredTasks = computed(() => {
  const tasks = taskStore.tasks
  const user = authStore.user

  if (!user || !Array.isArray(tasks)) return []

  switch (user.role) {
    case 'admin':
      return tasks
    case 'supervisor':
      return tasks.filter(t => t.supervisor_id === user.id)
    case 'employee':
      return tasks.filter(t => t.assigned_to === user.id)
    default:
      return []
  }
})

onMounted(async () => {
  await taskStore.fetchTasks()
  console.log('✅ Raw tasks:', toRaw(taskStore.tasks))
  console.log('✅ Current user:', authStore.user)
  console.log('✅ Filtered tasks after fetch:', filteredTasks.value)
})

watch(filteredTasks, (newVal) => {
  console.log('Filtered tasks updated:', newVal)
})

const formatDate = (date) => new Date(date).toLocaleDateString()
</script>

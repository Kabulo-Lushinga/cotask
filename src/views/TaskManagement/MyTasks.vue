<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <div class="flex-1 pt-12 p-3 md:p-6 overflow-auto">
      <h2 class="text-xl font-bold text-gray-800 mb-4">My Tasks</h2>

      <!-- Task List -->
   <ul v-if="filteredTasks.length" class="space-y-4">
  <router-link
      v-for="task in filteredTasks"
      :key="task.id"
      :to="`/${authStore.user.role}/tasks/${task.id}`"
      class="block p-4 border rounded-md bg-white shadow-sm hover:bg-slate-200">

      <h3 class="font-bold text-blue-900 text-[13.5px]">{{ task.title }}</h3>
      <p class="text-sm font-semibold text-gray-900">{{ task.description }}</p>
      <p class="text-sm text-gray-800">Status: {{ task.status }}</p>
      <p class="text-xs text-gray-600">Due: {{ formatDate(task.due_date) }}</p>
    </router-link>
  </ul>

      <p v-else class="text-gray-500">You have no assigned tasks.</p>

      <!-- Pagination Controls -->
      <div v-if="taskStore.totalPages > 1" class="flex justify-center mt-6 space-x-2">
        <button
          @click="changePage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="text-xs px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
          Previous
        </button>

        <span class="text-xs pt-1">Page {{ currentPage }} of {{ taskStore.totalPages }}</span>

        <button
          @click="changePage(currentPage + 1)"
          :disabled="currentPage === taskStore.totalPages"
          class="text-xs px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50">
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed, ref, watch } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import { useAuthStore } from '../../stores/Auth/AuthStore'

const taskStore = useTaskStore()
const authStore = useAuthStore()

const currentPage = ref(1)
const pageSize = 10

const fetch = async () => {
  await taskStore.fetchTasks(currentPage.value, pageSize)
}

// Filter tasks for logged-in user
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

onMounted(fetch)

watch(currentPage, fetch)

const changePage = (page) => {
  if (page >= 1 && page <= taskStore.totalPages) {
    currentPage.value = page
  }
}

const formatDate = (date) => new Date(date).toLocaleDateString()
</script>

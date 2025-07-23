<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div class="flex-1 flex flex-col">
      <main class="p-6">
        <h1 class="text-xl font-bold text-gray-800 mb-2">Welcome, {{ user?.name || 'Employee' }}</h1>
         <p class="text-blue-500 font-bold mb-4">Employee Dashboard</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div class="bg-white border p-6 rounded shadow">
            <h2 class="text-sm text-gray-400"> My Tasks</h2>
            <p class="text-3xl font-bold text-slate-800">{{ taskCount }}</p>
          </div>
        </div>

        <!-- Optional: Show task preview -->
        <div v-if="taskCount > 0" class="mt-8">
          <h2 class="font-semibold mb-2">Recent Tasks</h2>
          <div class="grid gap-4">
            <div
              v-for="task in employeeTasks"
              :key="task.id"
              class="bg-white border p-4 rounded shadow"
            >
              <h3 class="text-base font-bold text-gray-800">{{ task.title }}</h3>
              <p class="text-sm text-gray-600">Status: {{ task.status }}</p>
            </div>
          </div>
        </div>

        <div v-else class="mt-8 text-gray-500">No tasks assigned yet.</div>
      </main>
    </div>
  </div>
</template>


<script setup>
import { onMounted, computed } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import { useAuthStore } from '../../stores/Auth/AuthStore'

const taskStore = useTaskStore()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const tasks = computed(() => taskStore.tasks)

// Only get tasks assigned to the employee
const employeeTasks = computed(() => {
  if (!user.value || !Array.isArray(tasks.value)) return []
  return tasks.value.filter(t => t.assigned_to === user.value.id)
})

const taskCount = computed(() => employeeTasks.value.length)

onMounted(async () => {
  await taskStore.fetchTasks()
  console.log('Employee:', user.value)
  console.log('Assigned Tasks:', employeeTasks.value)
})
</script>

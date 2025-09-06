<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div class="flex-1 overflow-y-auto">
      <main class="pt-12 p-3 md:p-6 overflow-auto">
        <h1 class="text-xl font-bold text-gray-800 mb-2">Welcome, {{ user?.name || 'Employee' }}</h1>
         <p class="text-blue-500 font-bold mb-4">Employee Dashboard</p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div class="bg-white border p-6 rounded shadow">
            <h2 class="text-sm text-gray-400"> My Tasks</h2>
            <p class="text-3xl font-bold text-slate-800">{{ taskStore.total }}</p>
          </div>
        </div>

    <!-- Show tasks assigned to the employee -->
    <div v-if="taskCount > 0" class="mt-8">
      <div class="flex justify-between items-center mb-2">
        <h2 class="font-semibold">Recent Tasks</h2>
        <RouterLink
          to="/employee/tasks/my"
          class="text-sm text-blue-600 hover:underline">
          View All ({{ taskCount > 5 ? '5+' : taskCount }})
        </RouterLink>
      </div>

      <div class="grid gap-4 overflow-y-auto max-h-64 pr-2">
        <div
          v-for="task in recentTasks"
          :key="task.id"
          class="bg-white border p-4 rounded shadow">
          <h3 class="text-[13.7px] font-bold text-gray-800">{{ task.title }}</h3>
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

const recentTasks = computed(() => {
  const assigned = employeeTasks.value;
  return assigned.slice(0, 5); // Show only first 5
});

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

<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />

    <div class="flex-1 flex flex-col">
      <main class="pt-12 p-3 md:p-6 overflow-auto">
        <!-- Greeting -->
        <h1 class="text-xl font-bold text-gray-800 mb-2">
          Welcome, {{ auth.user?.name || 'Admin' }}
        </h1>
        <p class="text-blue-500 font-bold mb-4">Admin Dashboard</p>

        <!-- Stats -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Total Employees</p>
            <p class="text-3xl font-bold text-slate-800">{{ userStore.users.length }}</p>
          </div>
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Tasks Assigned</p>
            <p class="text-3xl font-bold text-slate-800">{{ taskStore.total }}</p>
          </div>
           <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Active Employees</p>
            <p class="text-3xl font-bold text-slate-800">{{ taskCount }}</p>
          </div>
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Reports Submitted</p>
            <p class="text-3xl font-bold text-slate-800">{{ reportCount }}</p>
          </div>
        </div>

        <!-- User Table -->
        <div class="bg-white border shadow p-6 rounded-lg">
          <h2 class="font-semibold mb-4">All Employees</h2>

          <p v-if="userStore.loading" class="text-sm text-gray-500">Loading users...</p>
          <p v-if="userStore.error" class="text-sm text-red-700">{{ userStore.error }}</p>

          <table v-if="userStore.users.length" class="min-w-full border text-sm">
            <thead class="bg-gray-100">
              <tr>
                <th class="p-2 text-center border-b">ID</th>
                <th class="p-2 text-center border-b">Name</th>
                <th class="p-2 text-center border-b">Email</th>
                <th class="p-2 text-center border-b">Role</th>
                <th class="p-2 text-center border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="(user, index) in userStore.users"
                :key="user.id"
                class="border-b hover:bg-gray-50 text-sm"
              >
                <td class="p-2 text-center">{{ index + 1 }}</td>
                <td class="p-2  text-center">{{ user.name }}</td>
                <td class="p-2  text-center">{{ user.email }}</td>
                <td class="p-2  text-center capitalize">{{ user.role }}</td>
                <td class="p-2  text-center space-x-1">
                  <button
                    v-if="user.role === 'employee'"
                    @click="userStore.promoteUser(user.id)"
                    class="bg-sky-800 text-white px-2 py-1 rounded text-xs hover:bg-sky-950"
                  >
                    Promote
                  </button>

                  <button
                    v-if="user.role === 'supervisor'"
                    @click="userStore.demoteUser(user.id)"
                    class="bg-yellow-500 text-white px-2 py-1 rounded text-xs hover:bg-yellow-600"
                  >
                    Demote
                  </button>

                  <button
                    @click="userStore.deleteUser(user.id)"
                    class="bg-red-800 text-white px-2 py-1 rounded text-xs hover:bg-red-950"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <div
            v-if="!userStore.users.length && !userStore.loading"
            class="text-gray-500 mt-4">
            No employees found.
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useAuthStore } from '../../stores/Auth/AuthStore'
import { useUserStore } from '../../stores/Users/UserStore'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import { useNotificationStore } from '../../stores/Notifications/NotificationsStore'
import Notifications from '../../components/Notifications/NotificationCard.vue'  

const auth = useAuthStore()
const userStore = useUserStore()
const taskStore = useTaskStore()

const taskCount = ref(0)
const reportCount = ref(0)

const fetchStats = async () => {
  try {
    const tasksRes = await api.get('/admin/tasks')
    const reportsRes = await api.get('/admin/reports')
    taskCount.value = tasksRes.data.length || 0
    reportCount.value = reportsRes.data.length || 0
  } catch (err) {
    console.error('Failed to load stats:', err)
  }
}

onMounted(() => {
  userStore.fetchUsers()
  fetchStats()
})
</script>

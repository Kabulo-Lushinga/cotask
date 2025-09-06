<!-- src/views/Dashboard/UserManagement.vue -->
<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />

    <div class="flex-1 flex flex-col pt-12 p-3 md:p-6 overflow-auto">
      <h1 class="text-xl font-bold text-gray-800 mb-2">User Management</h1>
      <p class="text-gray-500 mb-6">Manage all users in the system</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <!-- Total Employees -->
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Total Employees</p>
            <p class="text-3xl font-bold text-slate-800">{{ userStore.users.length }}</p>
          </div>

          <!-- Register New User with Button -->
          <div class="bg-white border shadow p-6 rounded-lg flex flex-col justify-between">
            <div>
              <p class="text-sm text-gray-500 mb-4">Register New User</p>
            </div>
            <RouterLink to="/admin/users/create" class="w-full">
              <button
                class="w-full bg-blue-700 font-bold text-sm hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition"
              >
                Add User
              </button>
            </RouterLink>
          </div>
        </div>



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

        <div v-if="!userStore.users.length && !userStore.loading" class="text-gray-500 mt-4">
          No users found.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useUserStore } from '../../stores/Users/UserStore'
import { onMounted } from 'vue'

const userStore = useUserStore()
onMounted(() => {
  userStore.fetchUsers()
})
</script>

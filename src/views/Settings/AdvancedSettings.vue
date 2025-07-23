<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />

    <div class="flex-1 flex flex-col">
      <main class="p-6 overflow-auto">
        <h1 class="text-base font-bold text-gray-800 mb-4">Account Settings</h1>
        <div class="max-w-xl bg-white p-6 rounded-lg shadow border">
          <h2 class="text-sm font-semibold mb-4">Edit Name</h2>

          <div class="mb-4">
            <label for="name" class="block text-xs-50 text-gray-600 mb-1"></label>
            <input
              v-model="newName"
              type="text"
              id="name"
              class="w-full border rounded text-sm px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            />
          </div>

          <div class="flex items-center space-x-4">
            <button
              @click="updateName"
              :disabled="loading"
              class="bg-blue-800 text-white px-2 py-1 text-sm rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Save Changes
            </button>
            <p v-if="success" class="text-green-600 text-xs">Name updated!</p>
            <p v-if="error" class="text-red-600 text-xs">{{ error }}</p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useAuthStore } from '../../stores/Auth/AuthStore'
import api from '@/services/ApiService'

const auth = useAuthStore()
const newName = ref(auth.user?.name || '')
const loading = ref(false)
const success = ref(false)
const error = ref('')

const updateName = async () => {
  loading.value = true
  error.value = ''
  success.value = false
  try {
    const res = await api.put(`/users/${auth.user.id}`, { name: newName.value })
    auth.user.name = newName.value // update local store
    success.value = true
  } catch (err) {
    error.value = err.response?.data?.message || 'Failed to update name'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
input:disabled {
  background-color: #f3f4f6;
  cursor: not-allowed;
}
</style>

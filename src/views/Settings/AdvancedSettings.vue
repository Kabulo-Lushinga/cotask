<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />

    <div class="flex-1 flex flex-col">
      <main class="pt-12 p-3 md:p-6 overflow-auto">
        <h1 class="text-base font-bold text-gray-800 mb-4">Account Settings</h1>
        <div class="max-w-xl bg-white p-6 rounded-lg shadow border">
          <h2 class="text-sm font-semibold mb-4">Edit Name</h2>

          <div class="mb-4">
            <label for="name" class="block text-sm text-gray-600 mb-1">Full Name</label>
            <input
              v-model="newName"
              type="text"
              id="name"
              class="w-full border rounded text-sm px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
              :disabled="loading"
            />
          </div>

          <div class="flex items-center space-x-4">
            <button
              @click="updateName"
              :disabled="loading"
              class="bg-blue-800 text-white px-4 py-1 text-sm rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Save Changes
            </button>
          </div>
        </div>
      </main>
    </div>

    <!-- ✅ Toast -->
    <Toast :show="toast.show" :message="toast.message" :type="toast.type" />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useUserStore } from '../../stores/Users/UserStore'
import { useToastStore } from '../../stores/Toast'

const userStore = useUserStore()
const toast = useToastStore()
const newName = ref('')

// Reset input whenever the logged-in user changes
watch(
  () => userStore.user?.id, // watch user ID to detect login change
  () => {
    newName.value = ''
  }
)

const loading = ref(false)

const updateName = async () => {
  if (!newName.value.trim()) {
    toast.triggerToast('Name cannot be empty', 'error')
    return
  }

  loading.value = true
  try {
    const res = await userStore.changeUserName(newName.value.trim())
    if (res.success) {
      toast.triggerToast('Name updated successfully!', 'success')
      newName.value = '' // clear after save
    } else {
      toast.triggerToast(res.message, 'error')
    }
  } catch (err) {
    toast.triggerToast(err.response?.data?.message || 'Failed to update name', 'error')
  } finally {
    loading.value = false
  }
}
</script>


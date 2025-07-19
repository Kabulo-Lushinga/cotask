<template>
  <div class="flex min-h-screen">
    <!-- Sidebar on the left -->
    <Sidebar />

    <!-- Main Content -->
    <main class="flex-1 p-8 bg-gray-50">
      <div class="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 class="text-2xl font-bold mb-6 text-slate-800">Create New User</h2>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div>
            <label class="block font-semibold text-gray-700">Full Name</label>
            <input v-model="form.name" type="text" class="input" required />
          </div>

          <div>
            <label class="block font-semibold text-gray-700">Email</label>
            <input v-model="form.email" type="email" class="input" required />
          </div>

          <div>
            <label class="block font-semibold text-gray-700">Role</label>
            <select v-model="form.role" class="input" required>
              <option disabled value="">Select a role</option>
              <option value="employee">Employee</option>
              <option value="supervisor">Supervisor</option>
            </select>
          </div>

          <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow">
            Create User
          </button>
        </form>

        <div v-if="userStore.error" class="text-red-500 mt-4">
          {{ userStore.error }}
        </div>
      </div>
    </main>
  </div>
</template>


<script setup>
import { reactive } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useUserStore } from '../../stores/Users/UserStore'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toast-notification'

const userStore = useUserStore()
const router = useRouter()
const toast = useToast()

// ✅ Define the form as a reactive object
const form = reactive({
  name: '',
  email: '',
  role: ''
})

const handleSubmit = async () => {
  try {
    await userStore.createUser(form)
    toast.success('✅ User created successfully!')
    router.push('/admin/dashboard')
  } catch (error) {
    toast.error(userStore.error || '❌ Failed to create user. Please try again.')
  }
}
</script>


<style scoped>
.input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #cbd5e0;
  border-radius: 0.375rem;
}
</style>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style="background-image: url('/images/bg.jpg')">
    
    <!-- Heading -->
    <h2 class="text-center text-3xl font-bold drop-shadow mb-8">Create Your CoTask Account</h2>
    
    <!-- Registration Card -->
    <div class="bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-2xl w-full max-w-xl border border-gray-300">
      <h3 class="text-center text-2xl font-semibold mb-6 text-black-900">Register</h3>

      <form @submit.prevent="handleRegister">
        <!-- Success -->
        <p v-if="successMessage" class="text-green-700 bg-green-100 border border-green-400 p-3 rounded mb-4 text-sm">
          {{ successMessage }}
        </p>

        <!-- Error -->
        <p v-if="errorMessage" class="text-red-700 bg-red-100 border border-red-400 p-3 rounded mb-4 text-sm">
          {{ errorMessage }}
        </p>

        <!-- Name -->
        <input
          v-model="name"
          type="text"
          placeholder="Full Name"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required
        />

        <!-- Email -->
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required
        />
        <input
          v-model="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required
        />

        <button
          type="submit"
          class="w-full bg-slate-800 text-white p-2 rounded hover:bg-slate-900 transition mb-4"
        >
          Register
        </button>

        <!-- Link to Login -->
        <p class="text-sm text-gray-600 text-center mt-4">
          Already have an account?
          <router-link to="/login" class="text-slate-800 font-medium hover">Login</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../stores/Auth/AuthStore'
import { useRouter } from 'vue-router'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const successMessage = ref('')
const errorMessage = ref('')

const auth = useAuthStore()
const router = useRouter()
const handleRegister = async () => {
  successMessage.value = ''
  errorMessage.value = ''

  if (password.value !== confirmPassword.value) {
    successMessage.value = ''
    errorMessage.value = "Passwords don't match"
    return
  }

  try {
    await auth.register({
      name: name.value,
      email: email.value,
      password: password.value,
    })

    errorMessage.value = '' // clear just in case
    successMessage.value = 'Account created! Redirecting...'

    setTimeout(() => {
      router.push(`/${auth.userRole}`)
    }, 1500)
  } catch (err) {
    successMessage.value = '' // clear just in case
    errorMessage.value = err?.response?.data?.error || err?.message || 'Registration failed.'
  }
}

</script>

<style scoped>
/* Tailwind handles all styling */
</style>

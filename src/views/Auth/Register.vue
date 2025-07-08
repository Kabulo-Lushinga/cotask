<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style="background-image: url('/images/bg.jpg')">
    
    <!-- Heading -->
    <h2 class="text-center text-3xl font-bold drop-shadow mb-8">Create Your CoTask Account</h2>
    
    <!-- Registration Card -->
    <div class="bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-2xl w-full max-w-xl border border-gray-300">
      <h3 class="text-center text-2xl font-semibold mb-6 text-black-700">Register</h3>

      <form @submit.prevent="handleRegister">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full mb-4 p-2 border border-gray-500 rounded"
          required
        />
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full mb-4 p-2 border border-gray-500 rounded"
          required
        />
        <input
          v-model="confirmPassword"
          type="password"
          placeholder="Confirm Password"
          class="w-full mb-4 p-2 border border-gray-500 rounded"
          required
        />

        <button
          type="submit"
          class="w-full bg-slate-950 text-white p-2 rounded hover:bg-slate-800 transition mb-4"
        >
          Register
        </button>

        <!-- Link to Login -->
        <p class="text-sm text-gray-600 text-center mt-4">
          Already have an account?
          <router-link to="/login" class="text-slate-800 font-medium hover:underline">Login here</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AuthService from '../../services/AuthService'

const email = ref('')
const password = ref('')

const handleRegister = async () => {
  const res = await AuthService.register({ email: email.value, password: password.value })
  console.log('Register response:', res.data)
}
</script>

<style scoped>
/* No custom styles needed since Tailwind classes are used directly */
</style>

<template>
  <div class="flex flex-col items-center justify-center min-h-screen bg-cover bg-center" style="background-image: url('/images/bg.jpg')">
    
    <!-- Welcome Heading -->
    <h2 class="text-center text-3xl font-bold drop-shadow mb-8">Welcome to CoTask</h2>
    
    <!-- Login Card -->
    <div class="bg-white/80 backdrop-blur-md p-10 rounded-xl shadow-2xl w-full max-w-xl border border-gray-300">
      <h3 class="text-center text-2xl font-semibold mb-6 text-gray-700">Login</h3>

      <form @submit.prevent="handleLogin">
        <input
          v-model="email"
          type="email"
          placeholder="Email"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required/>
        <input
          v-model="password"
          type="password"
          placeholder="Password"
          class="w-full text-sm mb-4 p-2 border border-gray-500 rounded"
          required/>
        <button
          type="submit"
          class="w-full bg-slate-800 text-white p-2 rounded hover:bg-slate-900 transition mb-4"
        >
          Login
        </button>

        <div class="flex justify-between text-sm text-gray-600 mt-4">
          <router-link to="/forgot-password" class="hover">Forgot password?</router-link>
          <router-link to="/register" class="text-slate-800 font-medium hover">Register</router-link>
        </div>

      <div class="relative my-4">
        <div class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-gray-400"></div>
        </div>
        <div class="relative flex justify-center text-sm">
          <span class="bg-white px-2 text-gray-600">Or continue with</span>
        </div>
      </div>

      <button
        type="button"
        @click="loginWithGoogle"
        class="w-full flex items-center justify-center gap-2 bg-white border border-gray-400 text-gray-800 p-3 rounded hover:bg-gray-50 transition"
      >
        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" class="w-5 h-5" />
        <span>Continue with Google</span>
      </button>

      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../../stores/Auth/AuthStore'
import { useRouter } from 'vue-router'
import { useToastStore } from '../../stores/Toast'

const email = ref('')
const password = ref('')
const auth = useAuthStore()
const router = useRouter()
const toast = useToastStore()

const handleLogin = async () => {
  try {
    await auth.login({ email: email.value, password: password.value })
    toast.triggerToast('Login successful!', 'success')
    router.push(`/${auth.userRole}`)
  } catch (err) {
    console.error('Login error:', err)
    const message = err?.response?.data?.message || err?.message || 'Login failed'
    toast.triggerToast(message, 'error')
  }
}

const loginWithGoogle = async () => {
  try {
    await auth.loginWithGoogle()
    toast.triggerToast('Login with Google successful!', 'success')
    router.push(`/${auth.userRole}`)
  } catch (err) {
    const message = err?.response?.data?.message || err?.message || 'Google login failed'
    toast.triggerToast(message, 'error')
  }
}
</script>

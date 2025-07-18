// src/stores/auth.js
import { defineStore } from 'pinia'
import AuthService from '@/services/AuthService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
    user: getStoredUser(),
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role || null,
  },

  actions: {
    async login(credentials) {
      try {
        const { token, user } = await AuthService.login(credentials)
        console.log('🔐 Logged-in user:', user)
        this.setAuthData(token, user)
      } catch (error) {
        console.error('Login failed:', error)
        throw error
      }
    },

    async register(userData) {
      try {
        const { token, user } = await AuthService.register(userData)
        this.setAuthData(token, user)
      } catch (error) {
        console.error('Registration failed:', error)
        throw error
      }
    },

    async logout() {
      try {
        await AuthService.logout()
      } catch (error) {
        console.warn('Logout warning:', error?.message || error)
      } finally {
        this.clearAuthData()
      }
    },

    setAuthData(token, user) {
      this.token = token
      this.user = user
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    },

    clearAuthData() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },
  },
})

// 🔧 Utility: parse stored user safely
function getStoredUser() {
  try {
    const userStr = localStorage.getItem('user')
    return userStr ? JSON.parse(userStr) : null
  } catch {
    return null
  }
}

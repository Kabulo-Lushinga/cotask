// src/stores/UserStore.js
import { defineStore } from 'pinia'
import api from '@/services/ApiService'
import UserService from '@/services/UserService' // ✅ import UserService
import { useAuthStore } from '@/stores/Auth/AuthStore' // ✅ import AuthStore


export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    user: JSON.parse(localStorage.getItem('user')) || {},
    loading: false,
    error: null,
  }),

  getters: {
    employeeCount: (state) =>
      state.users.filter((u) => u.role === 'employee').length,
    supervisorCount: (state) =>
      state.users.filter((u) => u.role === 'supervisor').length,
    adminCount: (state) =>
      state.users.filter((u) => u.role === 'admin').length,
  },

  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const res = await api.get('/admin/employees')
        this.users = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch users'
        console.error('Fetch users error:', this.error)
      } finally {
        this.loading = false
      }
    },

    async createUser(userData) {
      try {
        const res = await api.post('/admin/users', userData)
        this.users.push(res.data.user) 
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create user'
        throw err
      }
    },

    async promoteUser(id) {
      try {
        await api.put(`/admin/users/${id}/promote`)
        await this.fetchUsers()
      } catch (err) {
        console.error('Promotion failed:', err.response?.data?.message || err.message)
      }
    },

    async demoteUser(id) {
      try {
        await api.put(`/admin/users/${id}/demote`)
        await this.fetchUsers()
      } catch (err) {
        console.error('Demotion failed:', err.response?.data?.message || err.message)
      }
    },

    async deleteUser(id) {
      try {
        await api.delete(`/admin/users/${id}`)
        await this.fetchUsers()
      } catch (err) {
        console.error('Deletion failed:', err.response?.data?.message || err.message)
      }
    },

    // ✅ Update logged-in user's full name
    async changeUserName(fullName) {
      const auth = useAuthStore() 
      try {
        const res = await UserService.updateUserName(fullName)

        // update local user in store
        this.user.name = res.data.user.name  
        auth.user.name = res.data.user.name

        return { success: true, message: res.data.message }
      } catch (err) {
        console.error('changeUserName error:', err)
        return {
          success: false,
          message: err.response?.data?.message || 'Update failed',
        }
      }
    },
  },
})

import { defineStore } from 'pinia'
import TaskService from '@/services/TaskService'
import { useUserStore } from '@/stores/Users/UserStore'

export const useTaskStore = defineStore('task', {
  state: () => ({
    tasks: [],
    taskToEdit: null,
    loading: false,
    error: null,
  }),

  getters: {
    // Keep deletedTasks getter simple and safe
    deletedTasks(state) {
      if (!Array.isArray(state.tasks)) return []
      return state.tasks.filter(t => t.deletedAt !== null)
    }
  },

  actions: {
    setTaskToEdit(task) {
      this.taskToEdit = task
    },

    clearTaskToEdit() {
      this.taskToEdit = null
    },

    async fetchTasks() {
      this.loading = true
      this.error = null
      try {
        const res = await TaskService.fetchTasks()
        this.tasks = res.data.tasks || []
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to load tasks'
      } finally {
        this.loading = false
      }
    },

    // stores/Tasks/TaskStore.js
async createTask(data) {
  try {
    const res = await TaskService.createTask(data)
    this.tasks.push(res.data)
    return res.data
  } catch (err) {
    this.error = err.response?.data?.message || 'Failed to create task'
    throw err // 👈 IMPORTANT: rethrow so the form's catch block gets it
  }
},


    async updateTask(id, data) {
      try {
        const res = await TaskService.updateTask(id, data)
        const i = this.tasks.findIndex(t => t.id === id)
        if (i !== -1) this.tasks[i] = res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update task'
      }
    },

    async deleteTask(id) {
      try {
        await TaskService.deleteTask(id)
        const i = this.tasks.findIndex(t => t.id === id)
        if (i !== -1) {
          this.tasks[i].deletedAt = new Date().toISOString() // Soft-delete
        }
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete task'
      }
    },

    async restoreTask(id) {
      try {
        await TaskService.restoreTask(id)
        await this.fetchTasks() // reload to reflect restored task
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to restore task'
      }
    },

    // ⚠️ IMPORTANT: Filtering logic moved to an action (not getter)
    getFilteredTasks() {
      const userStore = useUserStore()
      const user = userStore.user

      if (!user || !Array.isArray(this.tasks)) return []

      switch (user.role) {
        case 'admin':
          return this.tasks
        case 'supervisor':
          return this.tasks.filter(t => t.supervisor_id === user.id)
        case 'employee':
          return this.tasks.filter(t => t.assigned_to === user.id)
        default:
          return []
      }
    }
  }
})

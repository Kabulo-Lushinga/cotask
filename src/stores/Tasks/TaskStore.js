import { defineStore } from 'pinia'
import TaskService from '@/services/TaskService'
import { useUserStore } from '@/stores/Users/UserStore'

export const useTaskStore = defineStore('task', {
 state: () => ({
  tasks: [],
  taskToEdit: null,
  loading: false,
  error: null,
  total: 0,
  currentPage: 1,
  totalPages: 1,
  pageSize: 10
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

  async fetchTasks(page = 1, limit = 10, search = '') {
  this.loading = true;
  try {
    const res = await TaskService.fetchTasks(page, limit, search);
    this.tasks = res.data.tasks;
    this.total = res.data.total;
    this.currentPage = res.data.currentPage;
    this.totalPages = res.data.totalPages;
    this.pageSize = res.data.pageSize;
  } catch (err) {
    this.error = err.response?.data?.message || 'Failed to fetch tasks';
  } finally {
    this.loading = false;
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

    async fetchTaskById(id) {
      this.loading = true;
      try {
        const res = await TaskService.getTask(id)  // ✅ matches your TaskService method
        return res.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch task'
        return null
      } finally {
        this.loading = false;
      }
    },

    async updateTaskStatus(taskId, status) {
  try {
    const res = await TaskService.updateTaskStatus(taskId, status);
    const i = this.tasks.findIndex(t => t.id === taskId);
    if (i !== -1) this.tasks[i] = res.data;
  } catch (err) {
    this.error = err.response?.data?.message || 'Failed to update task status';
  }
},

    // IMPORTANT: Filtering logic moved to an action (not getter)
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

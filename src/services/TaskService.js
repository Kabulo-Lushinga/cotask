import api from './ApiService';

export default class TaskService {
  static async fetchTasks(page = 1, limit = 10, search = '') {
    return await api.get('/tasks', {
      params: { page, limit, search }
    });
  }

  static async getTask(id) {
    return await api.get(`/tasks/${id}`);
  }

  static async createTask(taskData) {
    return await api.post('/tasks', taskData);
  }

  static async updateTask(id, updatedData) {
    return await api.put(`/tasks/${id}`, updatedData);
  }

  static async deleteTask(id) {
    return await api.delete(`/tasks/${id}`);
  }

  // Restore soft-deleted task
  static async restoreTask(id) {
    return await api.post(`/tasks/${id}/restore`);
  }
}

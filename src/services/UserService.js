import api from './ApiService'

export default class UserService {
  static async fetchUsers() {
    return await api.get('/users')
  }

  static async getUser(id) {
    return await api.get(`/users/${id}`)
  }
}

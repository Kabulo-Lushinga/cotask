import api from './ApiService'

export default class UserService {
  static async fetchUsers() {
    return await api.get('/users')
  }

   static async createUser() {
    return await api.post('/users', userData)
  }

  static async getUser(id) {
    return await api.get(`/users/${id}`)
  }
  

  static async updateUserName(fullName) {
    return await api.patch('/user/editname', { fullName })
  }
}

import api from './ApiService'

export default class AuthService {
  static async login(data) {
    return await api.post('/login', data)
  }

  static async register(data) {
    return await api.post('/register', data)
  }
    static async logout() {
        return await api.post('/logout')
    }       
}

import api from './ApiService'

export default class AuthService {
  static async login(data) {
    try {
      const response = await api.post('/auth/login', data)
      return response.data
    } catch (err) {
      // Log for debugging
      console.error('AuthService login error:', err.response || err)
      // Rethrow clean error
      throw err.response?.data || { message: 'Login failed' }
    }
  }

  static async register(data) {
    try {
      const response = await api.post('/auth/register', data)
      return response.data
    } catch (err) {
      console.error('AuthService register error:', err.response || err)
      throw err.response?.data || { message: 'Registration failed' }
    }
  }

  static async logout() {
    try {
      const response = await api.post('/auth/logout')
      return response.data
    } catch (err) {
      console.error('AuthService logout error:', err.response || err)
      throw err.response?.data || { message: 'Logout failed' }
    }
  }
}

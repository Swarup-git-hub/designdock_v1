import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const USE_MOCK_DATA = false // Force real API usage

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const authService = {
  async login(email, password) {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock login - accept any email/password for demo
      if (email && password) {
        const mockUser = {
          id: 1,
          name: email.split('@')[0],
          email: email,
          role: 'freelancer'
        }
        
        const mockToken = 'mock-jwt-token-' + Date.now()
        
        return {
          user: mockUser,
          token: mockToken
        }
      } else {
        throw new Error('Email and password are required')
      }
    }
    
    try {
      const response = await api.post('/auth/login', { email, password })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Login failed')
    }
  },

  async signup(userData) {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Mock signup
      if (userData.email && userData.password && userData.name) {
        const mockUser = {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          role: userData.role || 'freelancer'
        }
        
        const mockToken = 'mock-jwt-token-' + Date.now()
        
        return {
          user: mockUser,
          token: mockToken
        }
      } else {
        throw new Error('Name, email, and password are required')
      }
    }
    
    try {
      const response = await api.post('/auth/signup', userData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Signup failed')
    }
  },

  async verifyToken(token) {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Mock token verification
      if (token && token.startsWith('mock-jwt-token-')) {
        return {
          id: 1,
          name: 'Demo User',
          email: 'demo@example.com',
          role: 'freelancer'
        }
      } else {
        throw new Error('Invalid token')
      }
    }
    
    try {
      const response = await api.get('/auth/verify', {
        headers: { Authorization: `Bearer ${token}` }
      })
      return response.data.user
    } catch (error) {
      throw new Error('Invalid token')
    }
  },

  async getCurrentUser() {
    try {
      const response = await api.get('/auth/me')
      return response.data.user
    } catch (error) {
      throw new Error('Failed to get user data')
    }
  }
}

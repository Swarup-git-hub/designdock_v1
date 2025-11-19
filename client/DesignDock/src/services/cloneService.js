import axios from 'axios'
import { mockClones } from './mockData'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const USE_MOCK_DATA = !import.meta.env.VITE_API_URL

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

export const cloneService = {
  async getClones(techStack = 'all') {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (techStack === 'all') {
        return mockClones
      }
      return mockClones.filter(clone => 
        clone.techStack.some(tech => 
          tech.toLowerCase().includes(techStack.toLowerCase())
        )
      )
    }
    
    try {
      const response = await api.get('/clones', {
        params: { techStack }
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch clones')
    }
  },

  async getCloneById(id) {
    try {
      const response = await api.get(`/clones/${id}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch clone')
    }
  },

  async tryClone(id) {
    try {
      const response = await api.post(`/clones/${id}/try`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to start clone')
    }
  },

  async getCloneProgress(id) {
    try {
      const response = await api.get(`/clones/${id}/progress`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to get progress')
    }
  },

  async rateClone(id, rating) {
    try {
      const response = await api.post(`/clones/${id}/rate`, { rating })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to rate clone')
    }
  },

  async getPopularClones() {
    try {
      const response = await api.get('/clones/popular')
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch popular clones')
    }
  }
}

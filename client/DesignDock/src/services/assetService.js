import axios from 'axios'
import { mockAssets } from './mockData'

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

export const assetService = {
  async getFreeAssets(category = 'all') {
    if (USE_MOCK_DATA) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500))
      
      if (category === 'all') {
        return mockAssets.filter(asset => asset.isFree)
      }
      return mockAssets.filter(asset => asset.isFree && asset.category === category)
    }
    
    try {
      const response = await api.get('/assets/free', {
        params: { category }
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch free assets')
    }
  },

  async getPremiumAssets(category = 'all') {
    try {
      const response = await api.get('/assets/premium', {
        params: { category }
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch premium assets')
    }
  },

  async getAssetById(id) {
    try {
      const response = await api.get(`/assets/${id}`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch asset')
    }
  },

  async uploadAsset(formData) {
    try {
      const response = await api.post('/assets/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Upload failed')
    }
  },

  async downloadAsset(id) {
    try {
      const response = await api.get(`/assets/${id}/download`, {
        responseType: 'blob'
      })
      
      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `asset-${id}.zip`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
      
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Download failed')
    }
  },

  async likeAsset(id) {
    try {
      const response = await api.post(`/assets/${id}/like`)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to like asset')
    }
  },

  async searchAssets(query, filters = {}) {
    try {
      const response = await api.get('/assets/search', {
        params: { q: query, ...filters }
      })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Search failed')
    }
  }
}

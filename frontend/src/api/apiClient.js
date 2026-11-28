import axios from 'axios'

const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL?.trim()
const apiBaseUrl =
  configuredBaseUrl || (import.meta.env.DEV ? 'http://localhost:5000/api' : '/api')

const apiClient = axios.create({
  baseURL: apiBaseUrl.replace(/\/+$/, ''),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 35000,
})

export default apiClient

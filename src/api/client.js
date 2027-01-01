import axios from 'axios'

const client = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1',
})

// "Remember me" keeps the login in localStorage, otherwise only for this tab.
export function saveTokens({ accessToken, refreshToken }, remember) {
  clearTokens()
  const store = remember ? localStorage : sessionStorage
  store.setItem('accessToken', accessToken)
  store.setItem('refreshToken', refreshToken)
}

export function clearTokens() {
  for (const store of [localStorage, sessionStorage]) {
    store.removeItem('accessToken')
    store.removeItem('refreshToken')
  }
}

export const getToken = () =>
  localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken')

client.interceptors.request.use((config) => {
  const token = getToken()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// TODO: add token refresh (/auth/refresh) when the backend field names are confirmed.

export default client

import client from '../../api/client.js'

// Mock mode is ON until you put VITE_USE_MOCK=false in a .env file.
export const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false'

async function post(url, body, mockData = {}) {
  if (USE_MOCK) {
    await new Promise((resolve) => setTimeout(resolve, 500))
    return mockData
  }
  const response = await client.post(url, body)
  return response.data.data
}

const mockTokens = { accessToken: 'mock-access', refreshToken: 'mock-refresh' }

// Confirm these field names with the backend developer.
export const login = (email, password) =>
  post('/auth/login', { email, password }, mockTokens)

export const register = (fullName, email, password) =>
  post('/auth/register', { fullName, email, password })

export const verifyEmail = (email, otp) => {
  if (USE_MOCK && otp !== '123456') {
    return Promise.reject(new Error('Wrong code. In mock mode use 123456.'))
  }
  return post('/auth/verify-email', { email, otp })
}

export const forgotPassword = (email) =>
  post('/auth/forgot-password', { email })

export const resetPassword = (token, password) =>
  post('/auth/reset-password', { token, password })

export const getErrorMessage = (error) =>
  error.response?.data?.errors?.join(', ') ||
  error.response?.data?.message ||
  error.message

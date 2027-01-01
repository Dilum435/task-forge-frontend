import { useState } from 'react'
import { getErrorMessage } from './api.js'

// Shared loading and error handling for the auth forms.
export default function useSubmit() {
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(action) {
    setError('')
    setLoading(true)
    try {
      await action()
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }

  return { error, setError, loading, submit }
}

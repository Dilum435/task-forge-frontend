import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import TextField from '../../../components/TextField.jsx'
import { resetPassword } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import useSubmit from '../useSubmit.js'

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const { error, setError, loading, submit } = useSubmit()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const token = params.get('token')

  function handleSubmit(event) {
    event.preventDefault()
    if (password !== confirm) return setError('Passwords do not match.')
    submit(async () => {
      await resetPassword(token, password)
      navigate('/login', { state: { message: 'Password changed. Log in with your new password.' } })
    })
  }

  if (!token) {
    return (
      <AuthCard title="Link not valid" subtitle="Ask for a new password reset link.">
        <Link to="/forgot-password" className="text-sm font-semibold text-brand">Send a new link</Link>
      </AuthCard>
    )
  }

  return (
    <AuthCard title="Set a new password" subtitle="Use at least 8 characters.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <ErrorMessage>{error}</ErrorMessage>
        <TextField label="New password" type="password" autoComplete="new-password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
        <TextField label="Confirm password" type="password" autoComplete="new-password" minLength={8} value={confirm} onChange={(e) => setConfirm(e.target.value)} />
        <Button disabled={loading}>{loading ? 'Saving...' : 'Save password'}</Button>
      </form>
    </AuthCard>
  )
}

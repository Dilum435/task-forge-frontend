import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import TextField from '../../../components/TextField.jsx'
import { verifyEmail } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import useSubmit from '../useSubmit.js'

export default function VerifyEmailPage() {
  const [otp, setOtp] = useState('')
  const { error, loading, submit } = useSubmit()
  const navigate = useNavigate()
  const { state } = useLocation()

  if (!state?.email) return <Navigate to="/register" replace />

  function handleSubmit(event) {
    event.preventDefault()
    submit(async () => {
      await verifyEmail(state.email, otp)
      navigate('/login', { state: { message: 'Email verified. You can log in now.' } })
    })
  }

  return (
    <AuthCard title="Verify your email" subtitle={`Enter the code we sent to ${state.email}.`}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <ErrorMessage>{error}</ErrorMessage>
        <TextField label="Verification code" inputMode="numeric" autoComplete="one-time-code" maxLength={6} pattern="[0-9]{6}" placeholder="6-digit code" value={otp} onChange={(e) => setOtp(e.target.value)} />
        <Button disabled={loading}>{loading ? 'Checking...' : 'Verify email'}</Button>
        <Link to="/login" className="block text-xs font-semibold text-brand">← Back to log in</Link>
      </form>
    </AuthCard>
  )
}

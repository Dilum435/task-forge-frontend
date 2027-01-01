import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import TextField from '../../../components/TextField.jsx'
import { forgotPassword } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import InfoBox from '../components/InfoBox.jsx'
import useSubmit from '../useSubmit.js'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const { error, loading, submit } = useSubmit()
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()
    submit(async () => {
      await forgotPassword(email)
      navigate('/check-email', { state: { email } })
    })
  }

  return (
    <AuthCard title="Reset your password" subtitle="Enter the email address you use for TaskForge.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <ErrorMessage>{error}</ErrorMessage>
        <TextField label="Email address" type="email" autoComplete="email" placeholder="kasun.perera@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <Button disabled={loading}>{loading ? 'Sending...' : 'Send reset link'}</Button>
        <InfoBox title="After submitting">
          If an account matches that email address, you'll receive a password reset link.
        </InfoBox>
        <Link to="/login" className="block text-xs font-semibold text-brand">← Back to log in</Link>
      </form>
    </AuthCard>
  )
}

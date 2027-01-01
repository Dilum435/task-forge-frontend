import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import TextField from '../../../components/TextField.jsx'
import { register } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import useSubmit from '../useSubmit.js'

export default function RegisterPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirm: '' })
  const { error, setError, loading, submit } = useSubmit()
  const navigate = useNavigate()

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  function handleSubmit(event) {
    event.preventDefault()
    if (form.password !== form.confirm) return setError('Passwords do not match.')
    submit(async () => {
      await register(form.fullName.trim(), form.email, form.password)
      navigate('/verify-email', { state: { email: form.email } })
    })
  }

  return (
    <AuthCard title="Create your account" subtitle="Start planning your work with TaskForge.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <ErrorMessage>{error}</ErrorMessage>
        <TextField label="Full name" autoComplete="name" placeholder="Kasun Perera" value={form.fullName} onChange={update('fullName')} />
        <TextField label="Email address" type="email" autoComplete="email" placeholder="kasun.perera@example.com" value={form.email} onChange={update('email')} />
        <TextField label="Password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" value={form.password} onChange={update('password')} />
        <TextField label="Confirm password" type="password" autoComplete="new-password" minLength={8} placeholder="••••••••" value={form.confirm} onChange={update('confirm')} />
        <label className="flex items-center gap-2 text-xs">
          <input type="checkbox" required />
          <span>
            I agree to the{' '}
            <Link to="/terms" target="_blank" className="font-semibold text-brand">Terms and Conditions</Link>
          </span>
        </label>
        <Button disabled={loading}>{loading ? 'Creating account...' : 'Sign up'}</Button>
        <Link to="/login" className="block text-xs font-semibold text-brand text-center">
          Already have an account? Log in
        </Link>
      </form>
    </AuthCard>
  )
}

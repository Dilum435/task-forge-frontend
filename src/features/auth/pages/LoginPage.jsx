import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { saveTokens } from '../../../api/client.js'
import Button from '../../../components/Button.jsx'
import ErrorMessage from '../../../components/ErrorMessage.jsx'
import TextField from '../../../components/TextField.jsx'
import { login } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import GoogleButton from '../components/GoogleButton.jsx'
import useSubmit from '../useSubmit.js'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const { error, setError, loading, submit } = useSubmit()
  const navigate = useNavigate()
  const { state } = useLocation()

  function handleSubmit(event) {
    event.preventDefault()
    submit(async () => {
      const tokens = await login(email, password)
      saveTokens(tokens, remember)
      navigate('/dashboard')
    })
  }

  return (
    <AuthCard title="Welcome Back" subtitle="Login to continue">
      <form onSubmit={handleSubmit} className="space-y-4">
        {state?.message && (
          <p className="rounded-xl bg-green-50 px-4 py-2.5 text-sm text-green-700">{state.message}</p>
        )}
        <ErrorMessage>{error}</ErrorMessage>
        <TextField label="Email Address" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Password" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />

        <div className="flex items-center justify-between px-1 text-[0.8125rem]">
          <label className="flex cursor-pointer items-center gap-2 font-medium text-slate-600">
            <input type="checkbox" className="size-4 cursor-pointer accent-[#0468ff]" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
            Remember me
          </label>
          <Link to="/forgot-password" className="font-semibold text-[#0468ff] hover:underline">Forgot password?</Link>
        </div>

        <Button disabled={loading}>
          {loading ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Logging in...
            </>
          ) : (
            <>
              Log In
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </>
          )}
        </Button>

        <div className="flex items-center gap-3 py-1 text-xs font-medium text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          OR
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <GoogleButton onUnavailable={setError} />

        <p className="pt-2 text-center text-sm text-slate-500">
          New to TaskForge?{' '}
          <Link to="/register" className="font-semibold text-[#0468ff] hover:underline">Create an account</Link>
        </p>
      </form>
    </AuthCard>
  )
}

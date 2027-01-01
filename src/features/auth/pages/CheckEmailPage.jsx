import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import Button from '../../../components/Button.jsx'
import TextField from '../../../components/TextField.jsx'
import { USE_MOCK } from '../api.js'
import AuthCard from '../components/AuthCard.jsx'
import InfoBox from '../components/InfoBox.jsx'

export default function CheckEmailPage() {
  const { state } = useLocation()
  const navigate = useNavigate()

  if (!state?.email) return <Navigate to="/forgot-password" replace />

  return (
    <AuthCard title="Check your email" subtitle="We've sent instructions for your TaskForge account.">
      <div className="space-y-4">
        <TextField label="Email address" value={state.email} readOnly />
        <InfoBox title="After submitting">
          If an account matches that email address, you'll receive a password reset link.
        </InfoBox>
        <Link to="/login" className="block text-xs font-semibold text-brand">← Back to log in</Link>
        {USE_MOCK && (
          <Button variant="soft" onClick={() => navigate('/reset-password?token=sample')}>
            Open sample reset link
          </Button>
        )}
      </div>
    </AuthCard>
  )
}

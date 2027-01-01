import { Link } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'

export default function TermsPage() {
  return (
    <AuthCard title="Terms and Conditions" subtitle="Placeholder text.">
      <p className="mb-4 text-sm">The terms for TaskForge have not been written yet.</p>
      <Link to="/register" className="text-sm font-semibold text-brand">← Back to sign up</Link>
    </AuthCard>
  )
}

import { useNavigate } from 'react-router-dom'
import { clearTokens } from '../../../api/client.js'
import Button from '../../../components/Button.jsx'

// Temporary page so you can test login and logout.
export default function DashboardPage() {
  const navigate = useNavigate()

  function logout() {
    clearTokens()
    navigate('/login')
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 p-8 text-center">
      <h1 className="text-2xl font-bold text-brand-dark">Dashboard (coming next)</h1>
      <Button onClick={logout}>Log out</Button>
    </main>
  )
}

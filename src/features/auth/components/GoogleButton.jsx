import { FcGoogle } from 'react-icons/fc'
import Button from '../../../components/Button.jsx'

// TODO: connect Google sign-in once the backend has POST /auth/google
// and you have a Google OAuth Client ID.
export default function GoogleButton({ onUnavailable }) {
  return (
    <Button
      type="button"
      variant="outline"
      className="flex items-center justify-center gap-3"
      onClick={() => onUnavailable('Google sign-in is not available yet.')}
    >
      <FcGoogle className="size-5" aria-hidden="true" />
      Continue with Google
    </Button>
  )
}

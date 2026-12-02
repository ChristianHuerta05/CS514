import { Navigate } from 'react-router-dom'
import { useSession } from '../session'

export default function RequireOpen({ children }) {
  const { blocked } = useSession()
  if (blocked) return <Navigate to="/" replace />
  return children
}

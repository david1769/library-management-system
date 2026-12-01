import { Navigate, useLocation } from 'react-router-dom'
import { getAccessToken } from '../auth.js'

function ProtectedRoute({ children }) {
  const location = useLocation()

  if (!getAccessToken()) {
    return <Navigate replace state={{ from: location }} to="/login" />
  }

  return children
}

export default ProtectedRoute

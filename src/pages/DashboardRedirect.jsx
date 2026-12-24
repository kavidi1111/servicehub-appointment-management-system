
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function DashboardRedirect() {
  const { user } = useAuth()

  switch (user?.role) {
    case 'customer':
      return <Navigate to="/customer-dashboard" replace />

    case 'business_owner':
      return <Navigate to="/business-owner-dashboard" replace />

    case 'staff':
      return <Navigate to="/staff-dashboard" replace />

    case 'admin':
      return <Navigate to="/admin-dashboard" replace />

    default:
      return <Navigate to="/login" replace />
  }
}

export default DashboardRedirect

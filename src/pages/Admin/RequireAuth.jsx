import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import PageLoader from '../../components/common/PageLoader'

export default function RequireAuth() {
  const { status } = useAuth()
  const location = useLocation()

  if (status === 'checking') return <PageLoader />
  if (status === 'guest') return <Navigate to="/admin/login" replace state={{ from: location }} />

  return <Outlet />
}
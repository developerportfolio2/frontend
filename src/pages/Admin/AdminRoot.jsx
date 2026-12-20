import { Outlet } from 'react-router-dom'
import { AuthProvider } from '../../context/AuthContext'
import { AdminUiProvider } from '../../context/AdminUiContext'

export default function AdminRoot() {
  return (
    <AuthProvider>
      <AdminUiProvider>
        <meta name="robots" content="noindex, nofollow" />
        <Outlet />
      </AdminUiProvider>
    </AuthProvider>
  )
}
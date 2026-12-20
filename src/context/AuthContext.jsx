import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import adminApi, { clearToken, getToken, setToken, setUnauthorizedHandler } from '../services/adminApi'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState(() => (getToken() ? 'checking' : 'guest'))

  const signOutLocally = useCallback(() => {
    clearToken()
    setUser(null)
    setStatus('guest')
  }, [])

  useEffect(() => {
    setUnauthorizedHandler(signOutLocally)
    return () => setUnauthorizedHandler(() => {})
  }, [signOutLocally])

  useEffect(() => {
    if (status !== 'checking') return
    let alive = true

    adminApi
      .get('/auth/me')
      .then(({ data }) => {
        if (!alive) return
        setUser(data.user)
        setStatus('authed')
      })
      .catch(() => alive && signOutLocally())

    return () => {
      alive = false
    }
  }, [status, signOutLocally])

  const login = useCallback(async (email, password) => {
    const { data } = await adminApi.post('/auth/login', { email, password })
    setToken(data.token)
    setUser(data.user)
    setStatus('authed')
  }, [])

  const logout = useCallback(async () => {
    try {
      await adminApi.post('/auth/logout')
    } catch {
      /* the token may already be invalid */
    }
    signOutLocally()
  }, [signOutLocally])

  const value = useMemo(() => ({ user, status, login, logout }), [user, status, login, logout])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => useContext(AuthContext)
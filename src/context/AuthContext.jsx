import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('luxe_user')
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {
        localStorage.removeItem('luxe_user')
      }
    }
    setLoading(false)
  }, [])

  const register = (username, email, password) => {
    const users = JSON.parse(localStorage.getItem('luxe_users') || '[]')
    const exists = users.find(u => u.email === email)
    if (exists) throw new Error('An account with this email already exists.')
    const newUser = { id: Date.now(), username, email, password, joinedAt: new Date().toISOString() }
    users.push(newUser)
    localStorage.setItem('luxe_users', JSON.stringify(users))
    const { password: _, ...safeUser } = newUser
    localStorage.setItem('luxe_user', JSON.stringify(safeUser))
    setUser(safeUser)
    return safeUser
  }

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem('luxe_users') || '[]')
    const found = users.find(u => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password. Please try again.')
    const { password: _, ...safeUser } = found
    localStorage.setItem('luxe_user', JSON.stringify(safeUser))
    setUser(safeUser)
    return safeUser
  }

  const logout = () => {
    localStorage.removeItem('luxe_user')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

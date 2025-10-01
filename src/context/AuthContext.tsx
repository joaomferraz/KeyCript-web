import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import * as authApi from '../api/auth'

type AuthContextType = {
  token: string | null
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)
const TOKEN_KEY = 'kc_token'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem(TOKEN_KEY)
    if (saved) setToken(saved)
  }, [])

  const login = async (username: string, password: string) => {
    const { token } = await authApi.login({ username, password })
    setToken(token)
    localStorage.setItem(TOKEN_KEY, token)
  }

  const register = async (username: string, password: string) => {
    await authApi.register({ username, password })
    // opcional: auto-login após cadastro
    await login(username, password)
  }

  const logout = () => {
    setToken(null)
    localStorage.removeItem(TOKEN_KEY)
  }

  const value = useMemo(
    () => ({ token, isAuthenticated: !!token, login, register, logout }),
    [token]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth deve ser usado dentro de <AuthProvider>')
  return ctx
}

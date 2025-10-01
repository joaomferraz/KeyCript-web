import { useState } from 'react'
import type { FormEvent } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

export default function Register() {
  const { register } = useAuth()
  const nav = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    try {
      await register(username, password) // auto-login
      nav('/')
    } catch (err: any) {
      setError(err.message ?? 'Erro ao registrar')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="card">
      <h1>Registrar</h1>
      <form onSubmit={onSubmit} className="form">
        <label>
          Usuário
          <input value={username} onChange={e=>setUsername(e.target.value)} minLength={3} required />
        </label>
        <label>
          Senha
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} minLength={6} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={loading}>{loading ? 'Criando...' : 'Criar conta'}</button>
      </form>
      <p className="muted">Já tem conta? <Link to="/login">Entrar</Link></p>
    </section>
  )
}

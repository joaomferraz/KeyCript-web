import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const nav = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try { await login(username, password); nav('/') }
    catch (e: any) { setError(e.message ?? 'Erro ao entrar') }
    finally { setLoading(false) }
  }

  return (
    <section className="screen login">
      <div className="logo">
        <div className="kbd">⌨️</div>
        <div className="brand">KEYCRIPT</div>
      </div>

      <form className="form vertical" onSubmit={onSubmit}>
        <input placeholder="Email"  value={username} onChange={e=>setUsername(e.target.value)} required />
        <input type="password" placeholder="Senha" value={password} onChange={e=>setPassword(e.target.value)} required />
        {error && <p className="error center">{error}</p>}
        <button className="btn primary full" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
      </form>

      <div className="authlink">
        <Link to="/register">Crie uma conta</Link>
      </div>
    </section>
  )
}

import type { FormEvent } from 'react'
import { useEffect, useMemo, useState } from 'react'
import * as credApi from '../api/credentials'
import { useAuth } from '../context/AuthContext'
import type { Credential } from '../types'

export default function Dashboard() {
  const { token } = useAuth()
  const [items, setItems] = useState<Credential[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // form state
  const [title, setTitle] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [folder, setFolder] = useState('')

  const folders = useMemo(() => {
    const set = new Set(items.map(i => i.folder).filter(Boolean) as string[])
    return Array.from(set).sort()
  }, [items])

  useEffect(() => {
    if (!token) return
    setLoading(true)
    credApi.list(token)
      .then(setItems)
      .catch((e) => setError(e.message ?? 'Erro ao carregar'))
      .finally(() => setLoading(false))
  }, [token])

  const onCreate = async (e: FormEvent) => {
    e.preventDefault()
    if (!token) return
    setError(null)
    try {
      const created = await credApi.create(token, { title, username, password, folder: folder || undefined })
      setItems(prev => [created, ...prev])
      setTitle(''); setUsername(''); setPassword(''); setFolder('')
    } catch (e: any) {
      setError(e.message ?? 'Erro ao criar credencial')
    }
  }

  const onDelete = async (id: string) => {
    if (!token) return
    if (!confirm('Excluir esta credencial?')) return
    try {
      await credApi.remove(token, id)
      setItems(prev => prev.filter(i => i._id !== id))
    } catch (e: any) {
      alert(e.message ?? 'Erro ao excluir')
    }
  }

  return (
    <section className="grid">
      <div className="card">
        <h2>Nova credencial</h2>
        <form onSubmit={onCreate} className="form">
          <label>Título
            <input value={title} onChange={e=>setTitle(e.target.value)} required />
          </label>
          <label>Usuário
            <input value={username} onChange={e=>setUsername(e.target.value)} required />
          </label>
          <label>Senha
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
          </label>
          <label>Pasta (opcional)
            <input list="folders" value={folder} onChange={e=>setFolder(e.target.value)} />
            <datalist id="folders">
              {folders.map(f => <option key={f} value={f} />)}
            </datalist>
          </label>
          {error && <p className="error">{error}</p>}
          <button className="btn">Salvar</button>
        </form>
      </div>

      <div className="card">
        <h2>Minhas credenciais</h2>
        {loading ? <p className="muted">Carregando…</p> : (
          items.length === 0 ? (
            <p className="muted">Nenhuma credencial ainda.</p>
          ) : (
            <table className="table">
              <thead>
                <tr>
                  <th>Título</th>
                  <th>Usuário</th>
                  <th>Pasta</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {items.map(i => (
                  <tr key={i._id}>
                    <td>{i.title}</td>
                    <td>{i.username}</td>
                    <td>{i.folder || '-'}</td>
                    <td>
                      {/* MVP: só excluir; editar dá pra fazer depois */}
                      <button className="btn danger" onClick={() => onDelete(i._id)}>Excluir</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}
      </div>
    </section>
  )
}

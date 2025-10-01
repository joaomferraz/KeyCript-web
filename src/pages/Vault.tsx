// src/pages/Vault.tsx
import { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import * as credApi from '../api/credentials'
import type { Credential } from '../types'

function Row({ left, onClick }: { left: React.ReactNode; onClick?: () => void }) {
  return <button className="row" onClick={onClick}>{left}</button>
}

export default function Vault() {
  const { token } = useAuth()
  const [items, setItems] = useState<Credential[]>([])
  const [q, setQ] = useState('')

  useEffect(() => {
    if (!token) return
    credApi.list(token).then(setItems).catch(console.error)
  }, [token])

  const { folders, noFolder } = useMemo(() => {
    const groups: Record<string, Credential[]> = {}
    const nf: Credential[] = []
    items.forEach(c => {
      if (q && !(c.title + ' ' + c.username + ' ' + (c.folder ?? '')).toLowerCase().includes(q.toLowerCase())) return
      if (c.folder) (groups[c.folder] ||= []).push(c); else nf.push(c)
    })
    return { folders: Object.entries(groups).sort(([a],[b])=>a.localeCompare(b)), noFolder: nf }
  }, [items, q])

  return (
    <section className="screen">
      <h1 className="title">Cofre</h1>

      <div className="search">
        <span className="icon">🔎</span>
        <input placeholder="Buscar" value={q} onChange={e=>setQ(e.target.value)} />
      </div>

      {/* Pastas */}
      <div className="list">
        {folders.map(([name, list]) => (
          <Row key={name} left={<><span className="icon">📁</span>{name} <span className="muted count">{list.length}</span></>} />
        ))}
      </div>

      {/* Sem pasta */}
      {noFolder.length > 0 && <h2 className="subtitle">Sem pasta</h2>}
      <div className="list">
        {noFolder.map(c => (
          <Row key={c._id} left={<><span className="icon">👤</span>{c.title || 'Credencial'}</>} />
        ))}
      </div>
    </section>
  )
}

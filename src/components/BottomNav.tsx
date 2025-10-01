import { Link, useLocation } from 'react-router-dom'

const items = [
  { to: '/',        label: 'Cofre',     icon: 'safe' },
  { to: '/',        label: 'Sincronizar', icon: 'sync', action: true }, // placeholder
  { to: '/generator', label: 'Gerador', icon: 'wand' },
]

function Icon({ name }: { name: 'safe'|'sync'|'wand'|'folder'|'user'|'search'|'copy' }) {
  // SVGs inline bem leves (sem libs)
  const props = { width: 22, height: 22, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8 }
  switch (name) {
    case 'safe':  return <svg {...props} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M5 8h2M17 16h2"/></svg>
    case 'sync':  return <svg {...props} viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 0-15-6"/><path d="M3 6v6h6"/><path d="M3 12a9 9 0 0 0 15 6"/><path d="M21 18v-6h-6"/></svg>
    case 'wand':  return <svg {...props} viewBox="0 0 24 24"><path d="M15 4L4 15l5 5L20 9z"/><path d="M17 2l2 2M13 6l2 2M19 8l2 2M9 12l2 2"/></svg>
    case 'folder':return <svg {...props} viewBox="0 0 24 24"><path d="M3 7h6l2 2h10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
    case 'user':  return <svg {...props} viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M6 20a6 6 0 0 1 12 0"/></svg>
    case 'search':return <svg {...props} viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
    case 'copy':  return <svg {...props} viewBox="0 0 24 24"><rect x="9" y="9" width="13" height="13" rx="2"/><rect x="2" y="2" width="13" height="13" rx="2"/></svg>
  }
}

export default function BottomNav() {
  const { pathname } = useLocation()
  return (
    <nav className="tabbar">
      {items.map((it) => {
        const active = pathname === it.to
        if (it.action) {
          return (
            <button key={it.label} className="tabbtn" onClick={()=>window.location.reload()}>
              <Icon name={it.icon as any} />
            </button>
          )
        }
        return (
          <Link key={it.to} to={it.to} className={`tabbtn ${active ? 'active' : ''}`}>
            <Icon name={it.icon as any} />
          </Link>
        )
      })}
    </nav>
  )
}

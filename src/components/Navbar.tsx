import { Link, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const location = useLocation()

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link to="/" className="brand">KeyCript</Link>
        <nav>
          {isAuthenticated ? (
            <button className="btn danger" onClick={logout}>Sair</button>
          ) : (
            <>
              {location.pathname !== '/login' && <Link className="btn" to="/login">Login</Link>}
              {location.pathname !== '/register' && <Link className="btn outline" to="/register">Registrar</Link>}
            </>
          )}
        </nav>
      </div>
    </header>
  )
}

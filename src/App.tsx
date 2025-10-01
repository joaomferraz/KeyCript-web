import { Outlet, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import { useAuth } from './context/AuthContext'

export default function App() {
  const { isAuthenticated } = useAuth()
  const location = useLocation()
  const onAuthPage = location.pathname === '/login' || location.pathname === '/register'

  // Protege a raiz "/" → Dashboard
  if (!isAuthenticated && !onAuthPage) {
    return <Navigate to="/login" replace />
  }

  // Se já estiver logado e tentar ir p/ login/register, manda pro dashboard
  if (isAuthenticated && onAuthPage) {
    return <Navigate to="/" replace />
  }

  return (
    <div className="app">
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </div>
  )
}

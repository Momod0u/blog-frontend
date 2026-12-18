import { useContext } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function RouteProtegee() {
  const { token } = useContext(AuthContext)

  // pas de token : retour à la connexion, sinon on affiche la page demandée
  if (!token) return <Navigate to="/connexion" replace />
  return <Outlet />
}

export default RouteProtegee

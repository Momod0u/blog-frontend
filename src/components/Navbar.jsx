import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function Navbar() {
  // on récupère l'utilisateur connecté et la fonction de déconnexion
  const { user, logout } = useContext(AuthContext)

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/">Mon Blog</Link>
      <div className="d-flex gap-3 align-items-center">
        {user ? (
          <>
            <Link className="text-white" to="/mes-articles">Mes articles</Link>
            <Link className="text-white" to="/amis">Amis</Link>
            <span className="text-white">Bonjour, {user.nomComplet}</span>
            <button className="btn btn-outline-light btn-sm" onClick={logout}>
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link className="text-white" to="/connexion">Connexion</Link>
            <Link className="text-white" to="/inscription">Inscription</Link>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar

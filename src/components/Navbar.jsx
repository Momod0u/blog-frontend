import { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

function Navbar() {
  const { user, logout } = useContext(AuthContext)

  return (
    <nav className="barre">
      <Link className="logo" to="/">Mon Blog</Link>
      <div className="liens">
        {user ? (
          <>
            <NavLink to="/mes-articles">Mes articles</NavLink>
            <NavLink to="/amis">Amis</NavLink>
            <span className="salut">{user.nomComplet}</span>
            <button className="btn-sortie" onClick={logout}>Déconnexion</button>
          </>
        ) : (
          <>
            <NavLink to="/connexion">Connexion</NavLink>
            <NavLink to="/inscription" className="btn-cta">Inscription</NavLink>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar

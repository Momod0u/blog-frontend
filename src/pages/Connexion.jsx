import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

function Connexion() {
  const [username, setUsername] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  async function envoyer(e) {
    e.preventDefault() // empêche le rechargement de la page
    setErreur('')

    const rep = await fetch(`${API}/auth/connexion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, motDePasse })
    })
    const data = await rep.json()

    if (!rep.ok) return setErreur(data.message)

    login(data.token, data.user)
    navigate('/')
  }

  return (
    <form onSubmit={envoyer} className="auth-card col-md-5 mx-auto">
      <h2 className="mb-3">Connexion</h2>
      {erreur && <div className="alert alert-danger">{erreur}</div>}
      <input className="form-control mb-2" placeholder="Nom d'utilisateur"
        value={username} onChange={e => setUsername(e.target.value)} />
      <input className="form-control mb-3" type="password" placeholder="Mot de passe"
        value={motDePasse} onChange={e => setMotDePasse(e.target.value)} />
      <button className="btn btn-dark w-100">Se connecter</button>
    </form>
  )
}

export default Connexion



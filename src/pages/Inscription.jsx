import { useState, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

function Inscription() {
  const [nomComplet, setNomComplet] = useState('')
  const [username, setUsername] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  async function envoyer(e) {
    e.preventDefault()
    setErreur('')

    const rep = await fetch(`${API}/auth/inscription`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nomComplet, username, motDePasse })
    })
    const data = await rep.json()

    if (!rep.ok) return setErreur(data.message)

    // le compte existe : on enchaîne avec la connexion pour récupérer le token
    const repLogin = await fetch(`${API}/auth/connexion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, motDePasse })
    })
    const dataLogin = await repLogin.json()

    login(dataLogin.token, dataLogin.user)
    navigate('/')
  }

  return (
    <form onSubmit={envoyer} className="auth-card col-md-5 mx-auto">
      <h2 className="mb-3">Inscription</h2>
      {erreur && <div className="alert alert-danger">{erreur}</div>}
      <input className="form-control mb-2" placeholder="Nom complet"
        value={nomComplet} onChange={e => setNomComplet(e.target.value)} />
      <input className="form-control mb-2" placeholder="Nom d'utilisateur"
        value={username} onChange={e => setUsername(e.target.value)} />
      <input className="form-control mb-3" type="password" placeholder="Mot de passe"
        value={motDePasse} onChange={e => setMotDePasse(e.target.value)} />
      <button className="btn btn-dark w-100">S'inscrire</button>
    </form>
  )
}

export default Inscription



import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

export default function Amis() {
  const { token } = useContext(AuthContext)
  const [username, setUsername] = useState('')
  const [resultats, setResultats] = useState([])
  const [amis, setAmis] = useState([])
  const [message, setMessage] = useState('')

  const entetes = { Authorization: `Bearer ${token}` }

  function chargerAmis() {
    fetch(`${API}/amis`, { headers: entetes })
      .then((r) => r.json())
      .then((d) => setAmis(Array.isArray(d) ? d : []))
  }

  useEffect(() => {
    chargerAmis()
  }, [token])

  async function rechercher(nom) {
    const r = await fetch(`${API}/amis/recherche?username=${encodeURIComponent(nom)}`, {
      headers: entetes,
    })
    const d = await r.json()
    setResultats(Array.isArray(d) ? d : [])
    setMessage(Array.isArray(d) && d.length === 0 ? 'Aucun utilisateur trouvé.' : '')
  }

  function soumettre(e) {
    e.preventDefault()
    rechercher(username)
  }

  async function ajouter(id) {
    await fetch(`${API}/amis/${id}`, { method: 'POST', headers: entetes })
    await rechercher(username) // le bouton disparaît car deja_ami passe à vrai
    chargerAmis()
  }

  async function retirer(id) {
    await fetch(`${API}/amis/${id}`, { method: 'DELETE', headers: entetes })
    chargerAmis()
    if (username.trim()) rechercher(username)
  }

  return (
    <div className="colonne">
      <h2>Mes amis</h2>

      <form onSubmit={soumettre} className="d-flex gap-2 mb-3">
        <input
          className="form-control"
          placeholder="Chercher par nom d'utilisateur..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button className="btn btn-primary" type="submit">Chercher</button>
      </form>

      {message && <p className="text-muted">{message}</p>}

      {resultats.map((u) => (
        <div key={u.id} className="carte ligne-ami">
          <div>
            <strong>{u.nom_complet}</strong> <span className="text-muted">@{u.username}</span>
          </div>
          {u.deja_ami ? (
            <span className="etiquette">Déjà ami</span>
          ) : (
            <button className="btn btn-sm btn-primary" onClick={() => ajouter(u.id)}>
              Ajouter
            </button>
          )}
        </div>
      ))}

      <h4 className="mt-4">Ma liste ({amis.length})</h4>
      {amis.length === 0 && <p className="text-muted">Tu n'as pas encore d'amis.</p>}
      {amis.map((u) => (
        <div key={u.id} className="carte ligne-ami">
          <div>
            <strong>{u.nom_complet}</strong> <span className="text-muted">@{u.username}</span>
          </div>
          <button className="btn btn-sm btn-outline-danger" onClick={() => retirer(u.id)}>
            Retirer
          </button>
        </div>
      ))}
    </div>
  )
}

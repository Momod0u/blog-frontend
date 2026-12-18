import { useState, useEffect, useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

function Amis() {
  const { token } = useContext(AuthContext)
  const [recherche, setRecherche] = useState('')
  const [resultat, setResultat] = useState(null)
  const [amis, setAmis] = useState([])
  const [message, setMessage] = useState('')

  const entetes = { Authorization: `Bearer ${token}` }

  async function chargerAmis() {
    const rep = await fetch(`${API}/amis`, { headers: entetes })
    if (rep.ok) setAmis(await rep.json())
  }

  // la liste se charge à l'ouverture de la page
  useEffect(() => {
    chargerAmis()
  }, [token])

  async function chercher(e) {
    e.preventDefault()
    setMessage('')
    setResultat(null)

    // encodeURIComponent protège les caractères spéciaux dans l'adresse
    const rep = await fetch(
      `${API}/amis/recherche?username=${encodeURIComponent(recherche)}`,
      { headers: entetes }
    )
    const data = await rep.json()

    if (rep.ok) setResultat(data)
    else setMessage(data.message)
  }

  async function ajouter(id) {
    const rep = await fetch(`${API}/amis/${id}`, { method: 'POST', headers: entetes })
    const data = await rep.json()

    setMessage(data.message)
    if (rep.ok) {
      setResultat(null)
      chargerAmis()
    }
  }

  return (
    <div className="col-md-6 mx-auto">
      <h2 className="mb-3">Amis</h2>

      <form onSubmit={chercher} className="d-flex gap-2 mb-3">
        <input className="form-control" placeholder="Nom d'utilisateur"
          value={recherche} onChange={e => setRecherche(e.target.value)} />
        <button className="btn btn-dark">Rechercher</button>
      </form>

      {message && <div className="alert alert-info">{message}</div>}

      {resultat && (
        <div className="card mb-4">
          <div className="card-body d-flex justify-content-between align-items-center">
            <span>{resultat.nom_complet} (@{resultat.username})</span>
            <button className="btn btn-outline-dark btn-sm" onClick={() => ajouter(resultat.id)}>
              Ajouter
            </button>
          </div>
        </div>
      )}

      <h5>Ma liste d'amis</h5>
      {amis.length === 0 && <p>Tu n'as pas encore d'ami.</p>}
      <ul className="list-group">
        {amis.map(ami => (
          <li key={ami.id} className="list-group-item">
            {ami.nom_complet} (@{ami.username})
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Amis


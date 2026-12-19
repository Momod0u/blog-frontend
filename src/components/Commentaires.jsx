import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

export default function Commentaires({ articleId }) {
  const { token, user } = useContext(AuthContext)
  const [liste, setListe] = useState([])
  const [texte, setTexte] = useState('')
  const [erreur, setErreur] = useState('')

  const entetes = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  }

  // je recharge toute la liste après chaque ajout ou suppression, c'est plus simple
  function charger() {
    fetch(`${API}/commentaires/article/${articleId}`, { headers: entetes })
      .then((r) => r.json())
      .then((d) => setListe(Array.isArray(d) ? d : []))
      .catch(() => setErreur('Impossible de charger les commentaires'))
  }

  useEffect(() => {
    charger()
  }, [articleId, token])

  async function envoyer(e) {
    e.preventDefault()
    setErreur('')
    if (!texte.trim()) return
    const r = await fetch(`${API}/commentaires/article/${articleId}`, {
      method: 'POST',
      headers: entetes,
      body: JSON.stringify({ contenu: texte }),
    })
    if (!r.ok) {
      const d = await r.json()
      setErreur(d.message || 'Erreur')
      return
    }
    setTexte('')
    charger()
  }

  async function supprimer(id) {
    await fetch(`${API}/commentaires/${id}`, { method: 'DELETE', headers: entetes })
    charger()
  }

  return (
    <section className="commentaires">
      <h4>Commentaires ({liste.length})</h4>

      {liste.length === 0 && <p className="text-muted">Aucun commentaire pour l'instant.</p>}

      {liste.map((c) => (
        <div key={c.id} className="commentaire">
          <div className="commentaire-tete">
            <strong>{c.auteur}</strong>
            <span className="date">
              {new Date(c.cree_le).toLocaleDateString('fr-FR', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </span>
          </div>
          <p>{c.contenu}</p>
          {c.auteur_id === user?.id && (
            <button className="btn btn-sm btn-outline-danger" onClick={() => supprimer(c.id)}>
              Supprimer
            </button>
          )}
        </div>
      ))}

      <form onSubmit={envoyer} className="mt-3">
        <textarea
          className="form-control mb-2"
          rows="3"
          placeholder="Écris un commentaire..."
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        {erreur && <div className="alert alert-danger py-1">{erreur}</div>}
        <button className="btn btn-primary" type="submit">Commenter</button>
      </form>
    </section>
  )
}

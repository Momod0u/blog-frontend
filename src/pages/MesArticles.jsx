import { useState, useEffect, useContext } from 'react'
import { Link } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import ArticleForm from '../components/ArticleForm.jsx'

const API = import.meta.env.VITE_API_URL

function MesArticles() {
  const { token } = useContext(AuthContext)
  const [articles, setArticles] = useState([])
  const [erreur, setErreur] = useState('')

  const entetes = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }

  async function charger() {
    const rep = await fetch(`${API}/articles/miens`, { headers: entetes })
    const data = await rep.json()
    if (rep.ok) setArticles(data)
    else setErreur(data.message)
  }

  // la liste se charge une fois, à l'ouverture de la page
  useEffect(() => {
    charger()
  }, [token])

  async function creer(donnees) {
    setErreur('')
    const rep = await fetch(`${API}/articles`, {
      method: 'POST',
      headers: entetes,
      body: JSON.stringify(donnees)
    })

    if (!rep.ok) {
      const data = await rep.json()
      setErreur(data.message)
      return false
    }

    charger() // on recharge la liste pour voir le nouvel article
    return true
  }

  async function supprimer(id) {
    if (!window.confirm('Supprimer cet article ?')) return

    await fetch(`${API}/articles/${id}`, { method: 'DELETE', headers: entetes })
    charger()
  }

  return (
    <div>
      <h2 className="mb-3">Mes articles</h2>
      {erreur && <div className="alert alert-danger">{erreur}</div>}

      <ArticleForm onSubmit={creer} bouton="Publier" />

      {articles.length === 0 && <p>Tu n'as pas encore d'article.</p>}
      {articles.map(a => (
        <div key={a.id} className="card mb-3">
          <div className="card-body">
            <h5 className="card-title">
              {a.titre}
              {a.prive && <span className="badge bg-secondary ms-2">Privé</span>}
            </h5>
            <p className="card-text">{a.contenu}</p>
            <Link className="btn btn-outline-dark btn-sm me-2" to={`/articles/${a.id}/modifier`}>
              Modifier
            </Link>
            <button className="btn btn-outline-danger btn-sm" onClick={() => supprimer(a.id)}>
              Supprimer
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MesArticles


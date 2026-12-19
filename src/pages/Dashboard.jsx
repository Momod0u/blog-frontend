import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'
import ArticleCard from '../components/ArticleCard.jsx'

const API = import.meta.env.VITE_API_URL

export default function Dashboard() {
  const { token } = useContext(AuthContext)
  const [articles, setArticles] = useState([])
  const [recherche, setRecherche] = useState('')
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    fetch(`${API}/articles/tableau-de-bord`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        const d = await r.json()
        if (!r.ok) throw new Error(d.message || 'Erreur')
        setArticles(d)
      })
      .catch((e) => setErreur(e.message))
      .finally(() => setChargement(false))
  }, [token])

  // le filtre se fait ici dans le navigateur, pas besoin de rappeler le serveur
  const filtres = articles.filter((a) =>
    a.titre.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <div className="colonne">
      <h2>Tableau de bord</h2>
      <p className="text-muted">Tes articles et les articles publics de tes amis.</p>

      <input
        className="form-control mb-3"
        placeholder="Rechercher un article par titre..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {chargement && <p>Chargement...</p>}
      {erreur && <div className="alert alert-danger">{erreur}</div>}
      {!chargement && !erreur && filtres.length === 0 && (
        <p className="text-muted">Aucun article trouvé.</p>
      )}

      {filtres.map((a) => (
        <ArticleCard key={a.id} article={a} />
      ))}
    </div>
  )
}

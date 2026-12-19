import { useContext, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import Commentaires from '../components/Commentaires.jsx'

const API = import.meta.env.VITE_API_URL

export default function Article() {
  const { id } = useParams()
  const { token } = useContext(AuthContext)
  const [article, setArticle] = useState(null)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setArticle(null)
    setErreur('')
    fetch(`${API}/articles/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(async (r) => {
        const d = await r.json()
        if (!r.ok) throw new Error(d.message || 'Erreur')
        setArticle(d)
      })
      .catch((e) => setErreur(e.message))
  }, [id, token])

  if (erreur) {
    return (
      <div className="colonne">
        <div className="alert alert-danger">{erreur}</div>
        <Link to="/">← Retour</Link>
      </div>
    )
  }
  if (!article) return <div className="colonne">Chargement...</div>

  return (
    <div className="colonne">
      <Link to="/">← Retour</Link>
      <article className="carte mt-3">
        <h2>{article.titre}</h2>
        <p className="date">
          Par {article.auteur} ·{' '}
          {new Date(article.cree_le).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
          {article.prive && <span className="etiquette ms-2">Privé</span>}
        </p>
        <div className="contenu-article">{article.contenu}</div>
      </article>
      <Commentaires articleId={article.id} />
    </div>
  )
}

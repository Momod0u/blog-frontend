import { useState, useEffect, useContext } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext.jsx'
import ArticleForm from '../components/ArticleForm.jsx'

const API = import.meta.env.VITE_API_URL

function EditerArticle() {
  const { id } = useParams()   // id vaut "5", en texte
  const { token } = useContext(AuthContext)
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [erreur, setErreur] = useState('')

  const entetes = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  }

  // on récupère mes articles et on garde celui dont l'id est dans l'adresse
  useEffect(() => {
    fetch(`${API}/articles/miens`, { headers: entetes })
      .then(rep => rep.json())
      .then(liste => {
        const trouve = Array.isArray(liste) && liste.find(a => a.id === Number(id))
        if (trouve) setArticle(trouve)
        else setErreur('Article introuvable')
      })
  }, [id, token])

  async function modifier(donnees) {
    setErreur('')
    const rep = await fetch(`${API}/articles/${id}`, {
      method: 'PUT',
      headers: entetes,
      body: JSON.stringify(donnees)
    })

    if (!rep.ok) {
      const data = await rep.json()
      setErreur(data.message)
      return false
    }

    navigate('/mes-articles')
    return true
  }

  if (erreur) return <div className="alert alert-danger">{erreur}</div>
  if (!article) return <p>Chargement...</p>

  // le formulaire n'apparaît qu'une fois l'article chargé, pour être pré-rempli
  return (
    <div>
      <h2 className="mb-3">Modifier l'article</h2>
      <ArticleForm valeurs={article} onSubmit={modifier} bouton="Enregistrer" />
    </div>
  )
}

export default EditerArticle

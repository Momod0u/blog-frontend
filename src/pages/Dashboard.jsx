import useFetch from '../hooks/useFetch.js'
import ArticleCard from '../components/ArticleCard.jsx'

function Dashboard() {
  const { data, erreur, chargement } = useFetch('/articles/tableau-de-bord')

  if (chargement) return <p className="vide">Chargement...</p>
  if (erreur) return <div className="alert alert-danger">{erreur}</div>

  return (
    <div className="colonne">
      <h2 className="titre-page">Tableau de bord</h2>
      <p className="sous-titre">Tes articles et les articles publics de tes amis.</p>
      {data.length === 0 && <p className="vide">Aucun article pour le moment.</p>}
      {data.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}

export default Dashboard

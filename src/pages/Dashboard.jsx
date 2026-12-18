import useFetch from '../hooks/useFetch.js'
import ArticleCard from '../components/ArticleCard.jsx'

function Dashboard() {
  const { data, erreur, chargement } = useFetch('/articles/tableau-de-bord')

  if (chargement) return <p>Chargement...</p>
  if (erreur) return <div className="alert alert-danger">{erreur}</div>

  return (
    <div>
      <h2 className="mb-3">Tableau de bord</h2>
      {data.length === 0 && <p>Aucun article pour le moment.</p>}
      {data.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  )
}

export default Dashboard

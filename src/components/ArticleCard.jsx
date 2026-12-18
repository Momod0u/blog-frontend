function ArticleCard({ article }) {
  return (
    <div className="card mb-3">
      <div className="card-body">
        <h5 className="card-title">
          {article.titre}
          {article.prive && <span className="badge bg-secondary ms-2">Privé</span>}
        </h5>
        <h6 className="card-subtitle mb-2 text-muted">
          {article.auteur} · {new Date(article.cree_le).toLocaleDateString('fr-FR')}
        </h6>
        <p className="card-text">{article.contenu}</p>
      </div>
    </div>
  )
}

export default ArticleCard

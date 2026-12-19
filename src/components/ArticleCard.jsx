function ArticleCard({ article }) {
  // date écrite en toutes lettres : 19 décembre 2026
  const date = new Date(article.cree_le).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <article className="carte">
      <div className="carte-haut">
        <div className="avatar">{article.auteur?.[0]?.toUpperCase()}</div>
        <div>
          <div className="auteur">{article.auteur}</div>
          <div className="date">{date}</div>
        </div>
        {article.prive && <span className="etiquette">Privé</span>}
      </div>
      <h3 className="carte-titre">{article.titre}</h3>
      <p className="carte-texte">{article.contenu}</p>
    </article>
  )
}

export default ArticleCard

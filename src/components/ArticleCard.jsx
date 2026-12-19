import { Link } from 'react-router-dom'

const LONGUEUR_EXTRAIT = 160

export default function ArticleCard({ article }) {
  const trop_long = article.contenu.length > LONGUEUR_EXTRAIT
  const extrait = trop_long
    ? article.contenu.slice(0, LONGUEUR_EXTRAIT).trimEnd() + '…'
    : article.contenu

  const date = new Date(article.cree_le).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <article className="carte">
      <div className="carte-tete">
        <div className="avatar">{article.auteur?.charAt(0).toUpperCase()}</div>
        <div>
          <strong>{article.auteur}</strong>
          <div className="date">{date}</div>
        </div>
        {article.prive && <span className="etiquette ms-auto">Privé</span>}
      </div>

      <h3>{article.titre}</h3>
      <p className="extrait">{extrait}</p>

      <div className="carte-pied">
        <Link to={`/articles/${article.id}`} className="lien-lire">
          Lire la suite
        </Link>
        <span className="nb-com">💬 {article.nb_commentaires ?? 0}</span>
      </div>
    </article>
  )
}

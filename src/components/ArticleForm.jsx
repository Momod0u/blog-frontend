import { useState } from 'react'

// valeurs : l'article à pré-remplir (vide pour une création)
// onSubmit : la fonction du parent qui envoie les données au serveur
function ArticleForm({ valeurs, onSubmit, bouton }) {
  const [titre, setTitre] = useState(valeurs?.titre ?? '')
  const [contenu, setContenu] = useState(valeurs?.contenu ?? '')
  const [prive, setPrive] = useState(valeurs?.prive ?? false)

  async function envoyer(e) {
    e.preventDefault()
    const reussi = await onSubmit({ titre, contenu, prive })

    // après une création réussie, on vide le formulaire
    if (reussi && !valeurs) {
      setTitre('')
      setContenu('')
      setPrive(false)
    }
  }

  return (
    <form onSubmit={envoyer} className="mb-4">
      <input className="form-control mb-2" placeholder="Titre"
        value={titre} onChange={e => setTitre(e.target.value)} />
      <textarea className="form-control mb-2" rows="4" placeholder="Contenu"
        value={contenu} onChange={e => setContenu(e.target.value)} />
      <div className="form-check mb-3">
        <input className="form-check-input" type="checkbox" id="prive"
          checked={prive} onChange={e => setPrive(e.target.checked)} />
        <label className="form-check-label" htmlFor="prive">Article privé</label>
      </div>
      <button className="btn btn-dark">{bouton}</button>
    </form>
  )
}

export default ArticleForm

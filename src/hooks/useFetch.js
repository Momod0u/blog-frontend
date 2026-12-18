import { useState, useEffect, useContext } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'

const API = import.meta.env.VITE_API_URL

// remplace ton useFetch du cours si le tien n'envoie pas le token
function useFetch(chemin) {
  const { token } = useContext(AuthContext)
  const [data, setData] = useState(null)
  const [erreur, setErreur] = useState('')
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    fetch(`${API}${chemin}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(rep => rep.json().then(d => ({ ok: rep.ok, d })))
      .then(({ ok, d }) => (ok ? setData(d) : setErreur(d.message)))
      .catch(() => setErreur('Serveur injoignable'))
      .finally(() => setChargement(false))
  }, [chemin, token])

  return { data, erreur, chargement }
}

export default useFetch


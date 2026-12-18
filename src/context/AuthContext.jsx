import { createContext, useState } from 'react'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // au démarrage on relit le casier, pour rester connecté après un F5
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'))

  function login(nouveauToken, nouvelUser) {
    localStorage.setItem('token', nouveauToken)
    localStorage.setItem('user', JSON.stringify(nouvelUser))
    setToken(nouveauToken)
    setUser(nouvelUser)
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

import Article from './pages/Article.jsx'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import RouteProtegee from './components/RouteProtegee.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Connexion from './pages/Connexion.jsx'
import Inscription from './pages/Inscription.jsx'
import Amis from './pages/Amis.jsx'
import MesArticles from './pages/MesArticles.jsx'
import EditerArticle from './pages/EditerArticle.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main className="container mt-4">
        <Routes>
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />

          <Route element={<RouteProtegee />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/mes-articles" element={<MesArticles />} />
            <Route path="/articles/:id/modifier" element={<EditerArticle />} />
            <Route path="/articles/:id" element={<Article />} />
        <Route path="/amis" element={<Amis />} />
          </Route>
        </Routes>
      </main>
    </>
  )
}

export default App

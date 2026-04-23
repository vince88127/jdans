import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Demands from './pages/Demands'
import Scripts from './pages/Scripts'
import Resources from './pages/Resources'
import Learning from './pages/Learning'
import Tools from './pages/Tools'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900 flex flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/demands" element={<Demands />} />
            <Route path="/scripts" element={<Scripts />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/tools" element={<Tools />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

import { Routes, Route } from 'react-router-dom'

// Layout/Shared
import Navbar from './components/Navbar'

// Pages
import LandingPage from './pages/LandingPage'
import LanguageSelection from './pages/LanguageSelection'
import Dashboard from './pages/Dashboard'
import MessageScanner from './pages/MessageScanner'
import UrlScanner from './pages/UrlScanner'
import UpiChecker from './pages/UpiChecker'
import AlertResult from './pages/AlertResult'
import ScamAwareness from './pages/ScamAwareness'
import Settings from './pages/Settings'

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/language" element={<LanguageSelection />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scan-message" element={<MessageScanner />} />
          <Route path="/scan-url" element={<UrlScanner />} />
          <Route path="/scan-upi" element={<UpiChecker />} />
          <Route path="/alert" element={<AlertResult />} />
          <Route path="/learn" element={<ScamAwareness />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
  )
}

export default App

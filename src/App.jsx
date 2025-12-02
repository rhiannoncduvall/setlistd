import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-stage-black">
        <Routes>
          <Route path="/" element={<div className="p-8"><h1 className="text-4xl font-display text-electric-violet">Setlistd</h1><p className="text-setlist-white mt-4">Coming soon...</p></div>} />
        </Routes>
      </div>
    </Router>
  )
}

export default App


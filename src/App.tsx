import { Routes, Route } from 'react-router-dom'
import CreatePoll from './pages/CreatePoll'
import Vote from './pages/Vote'
import Results from './pages/Results'

export default function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<CreatePoll />} />
        <Route path="/:id" element={<Vote />} />
        <Route path="/:id/results" element={<Results />} />
      </Routes>
    </div>
  )
}

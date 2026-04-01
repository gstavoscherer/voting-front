import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPoll } from '../api'
import type { Poll } from '../types'
import BarChart from '../components/BarChart'

export default function Results() {
  const { id } = useParams<{ id: string }>()
  const [poll, setPoll] = useState<Poll | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!id) return
    getPoll(id)
      .then(setPoll)
      .catch(() => setError('Votacao nao encontrada'))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <div className="message">Carregando...</div>
  if (error) return <div className="message">{error}</div>
  if (!poll) return null

  if (!poll.is_closed) {
    return (
      <div>
        <h1>{poll.title}</h1>
        <div className="message">Votacao ainda em andamento.</div>
        <Link to={`/${id}`} style={{ color: '#646cff' }}>
          Voltar para votacao
        </Link>
      </div>
    )
  }

  return (
    <div>
      <h1>{poll.title}</h1>
      <p style={{ color: '#aaa', marginBottom: '1rem' }}>Resultados</p>
      {poll.results && <BarChart results={poll.results} voteType={poll.vote_type} />}
    </div>
  )
}

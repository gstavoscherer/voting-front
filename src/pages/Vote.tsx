import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getPoll, voteSingle, voteMultiple, voteRanking, closePoll } from '../api'
import type { Poll } from '../types'
import RadioVote from '../components/RadioVote'
import CheckboxVote from '../components/CheckboxVote'
import RankingVote from '../components/RankingVote'

export default function Vote() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [poll, setPoll] = useState<Poll | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [voted, setVoted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!id) return
    getPoll(id)
      .then((p) => {
        setPoll(p)
        if (p.has_voted) setVoted(true)
        if (p.is_closed) navigate(`/${id}/results`, { replace: true })
      })
      .catch(() => setError('Votacao nao encontrada'))
      .finally(() => setLoading(false))
  }, [id, navigate])

  const handleSingle = async (optionId: number) => {
    if (!id) return
    setSubmitting(true)
    try {
      await voteSingle(id, optionId)
      setVoted(true)
    } catch (e: unknown) {
      if (e && typeof e === 'object' && 'error' in e && (e as { error: string }).error === 'Already voted') setVoted(true)
      else setError('Erro ao votar')
    } finally {
      setSubmitting(false)
    }
  }

  const handleMultiple = async (optionIds: number[]) => {
    if (!id) return
    setSubmitting(true)
    try {
      await voteMultiple(id, optionIds)
      setVoted(true)
    } catch (e: unknown) {
      if (e && typeof e === 'object' && 'error' in e && (e as { error: string }).error === 'Already voted') setVoted(true)
      else setError('Erro ao votar')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRanking = async (rankings: { option_id: number; rank: number }[]) => {
    if (!id) return
    setSubmitting(true)
    try {
      await voteRanking(id, rankings)
      setVoted(true)
    } catch (e: unknown) {
      if (e && typeof e === 'object' && 'error' in e && (e as { error: string }).error === 'Already voted') setVoted(true)
      else setError('Erro ao votar')
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = async () => {
    if (!id) return
    await closePoll(id)
    navigate(`/${id}/results`)
  }

  if (loading) return <div className="message">Carregando...</div>
  if (error) return <div className="message">{error}</div>
  if (!poll) return null

  if (voted) {
    return (
      <div>
        <h1>{poll.title}</h1>
        <div className="message">Voce ja votou! Aguarde o encerramento para ver os resultados.</div>
        {poll.is_owner && (
          <button className="btn-danger" style={{ marginTop: '1rem' }} onClick={handleClose}>
            Encerrar votacao
          </button>
        )}
      </div>
    )
  }

  return (
    <div>
      <h1>{poll.title}</h1>
      {poll.vote_type === 'single' && (
        <RadioVote options={poll.options} onSubmit={handleSingle} disabled={submitting} />
      )}
      {poll.vote_type === 'multiple' && (
        <CheckboxVote options={poll.options} onSubmit={handleMultiple} disabled={submitting} />
      )}
      {poll.vote_type === 'ranking' && (
        <RankingVote options={poll.options} onSubmit={handleRanking} disabled={submitting} />
      )}
      {poll.is_owner && (
        <button className="btn-danger" style={{ marginTop: '2rem' }} onClick={handleClose}>
          Encerrar votacao
        </button>
      )}
    </div>
  )
}

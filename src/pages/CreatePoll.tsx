import { useState } from 'react'
import { createPoll } from '../api'
import type { VoteType } from '../types'

export default function CreatePoll() {
  const [title, setTitle] = useState('')
  const [voteType, setVoteType] = useState<VoteType>('single')
  const [options, setOptions] = useState(['', ''])
  const [createdLink, setCreatedLink] = useState('')
  const [error, setError] = useState('')

  const addOption = () => setOptions([...options, ''])

  const removeOption = (index: number) => {
    if (options.length <= 2) return
    setOptions(options.filter((_, i) => i !== index))
  }

  const updateOption = (index: number, value: string) => {
    const updated = [...options]
    updated[index] = value
    setOptions(updated)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const filtered = options.filter((o) => o.trim())
    if (!title.trim()) {
      setError('Digite um titulo')
      return
    }
    if (filtered.length < 2) {
      setError('Minimo 2 opcoes')
      return
    }
    try {
      const poll = await createPoll(title.trim(), voteType, filtered)
      setCreatedLink(`${window.location.origin}/vote/${poll.id}`)
    } catch {
      setError('Erro ao criar votacao')
    }
  }

  if (createdLink) {
    return (
      <div>
        <h1>Votacao criada!</h1>
        <div className="link-box">
          <p>Compartilhe o link:</p>
          <a href={createdLink}>{createdLink}</a>
        </div>
        <button
          className="btn-secondary"
          style={{ marginTop: '1rem' }}
          onClick={() => {
            navigator.clipboard.writeText(createdLink)
          }}
        >
          Copiar link
        </button>
        <button
          className="btn-primary"
          style={{ marginTop: '1rem', marginLeft: '0.5rem' }}
          onClick={() => {
            setCreatedLink('')
            setTitle('')
            setOptions(['', ''])
          }}
        >
          Criar outra
        </button>
      </div>
    )
  }

  return (
    <div>
      <h1>Criar Votacao</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Titulo</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex: Onde vamos jantar?"
          />
        </div>
        <div className="form-group">
          <label>Tipo</label>
          <select value={voteType} onChange={(e) => setVoteType(e.target.value as VoteType)}>
            <option value="single">Escolha unica</option>
            <option value="multiple">Multipla escolha</option>
            <option value="ranking">Ranking</option>
          </select>
        </div>
        <div className="form-group">
          <label>Opcoes</label>
          {options.map((opt, i) => (
            <div className="option-row" key={i}>
              <input
                type="text"
                value={opt}
                onChange={(e) => updateOption(i, e.target.value)}
                placeholder={`Opcao ${i + 1}`}
              />
              {options.length > 2 && (
                <button type="button" className="btn-danger" onClick={() => removeOption(i)}>
                  X
                </button>
              )}
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={addOption}>
            + Adicionar opcao
          </button>
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem' }}>
          Criar votacao
        </button>
      </form>
    </div>
  )
}

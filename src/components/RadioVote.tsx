import { useState } from 'react'
import type { PollOption } from '../types'

interface Props {
  options: PollOption[]
  onSubmit: (optionId: number) => void
  disabled: boolean
}

export default function RadioVote({ options, onSubmit, disabled }: Props) {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <div>
      {options.map((opt) => (
        <div
          key={opt.id}
          className={`vote-option ${selected === opt.id ? 'selected' : ''}`}
          onClick={() => !disabled && setSelected(opt.id)}
        >
          <input
            type="radio"
            name="vote"
            checked={selected === opt.id}
            onChange={() => setSelected(opt.id)}
            disabled={disabled}
          />
          <label>{opt.label}</label>
        </div>
      ))}
      <button
        className="btn-primary"
        style={{ marginTop: '1rem' }}
        disabled={selected === null || disabled}
        onClick={() => selected !== null && onSubmit(selected)}
      >
        Votar
      </button>
    </div>
  )
}

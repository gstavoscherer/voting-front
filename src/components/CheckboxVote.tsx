import { useState } from 'react'
import type { PollOption } from '../types'

interface Props {
  options: PollOption[]
  onSubmit: (optionIds: number[]) => void
  disabled: boolean
}

export default function CheckboxVote({ options, onSubmit, disabled }: Props) {
  const [selected, setSelected] = useState<Set<number>>(new Set())

  const toggle = (id: number) => {
    if (disabled) return
    const next = new Set(selected)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(next)
  }

  return (
    <div>
      {options.map((opt) => (
        <div
          key={opt.id}
          className={`vote-option ${selected.has(opt.id) ? 'selected' : ''}`}
          onClick={() => toggle(opt.id)}
        >
          <input
            type="checkbox"
            checked={selected.has(opt.id)}
            onChange={() => toggle(opt.id)}
            disabled={disabled}
          />
          <label>{opt.label}</label>
        </div>
      ))}
      <button
        className="btn-primary"
        style={{ marginTop: '1rem' }}
        disabled={selected.size === 0 || disabled}
        onClick={() => onSubmit([...selected])}
      >
        Votar
      </button>
    </div>
  )
}

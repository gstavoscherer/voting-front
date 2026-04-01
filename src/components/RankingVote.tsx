import { useState } from 'react'
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { PollOption } from '../types'

interface Props {
  options: PollOption[]
  onSubmit: (rankings: { option_id: number; rank: number }[]) => void
  disabled: boolean
}

function SortableItem({ option, rank }: { option: PollOption; rank: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: option.id,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  return (
    <div ref={setNodeRef} style={style} className="ranking-item" {...attributes} {...listeners}>
      <span className="rank-number">{rank}</span>
      <span className="grip">⠿</span>
      <span>{option.label}</span>
    </div>
  )
}

export default function RankingVote({ options, onSubmit, disabled }: Props) {
  const [items, setItems] = useState(options)
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (over && active.id !== over.id) {
      setItems((prev) => {
        const oldIndex = prev.findIndex((i) => i.id === active.id)
        const newIndex = prev.findIndex((i) => i.id === over.id)
        return arrayMove(prev, oldIndex, newIndex)
      })
    }
  }

  const handleSubmit = () => {
    const rankings = items.map((item, index) => ({
      option_id: item.id,
      rank: index + 1,
    }))
    onSubmit(rankings)
  }

  return (
    <div>
      <p style={{ color: '#aaa', marginBottom: '0.75rem' }}>Arraste para ordenar (1 = favorito)</p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          {items.map((opt, index) => (
            <SortableItem key={opt.id} option={opt} rank={index + 1} />
          ))}
        </SortableContext>
      </DndContext>
      <button
        className="btn-primary"
        style={{ marginTop: '1rem' }}
        disabled={disabled}
        onClick={handleSubmit}
      >
        Votar
      </button>
    </div>
  )
}

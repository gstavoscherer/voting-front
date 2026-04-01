import type { OptionResult } from '../types'

interface Props {
  results: OptionResult[]
  voteType: string
}

export default function BarChart({ results, voteType }: Props) {
  const maxCount = Math.max(...results.map((r) => r.count), 1)
  const total = results.reduce((sum, r) => sum + r.count, 0)

  if (voteType === 'ranking') {
    const sorted = [...results].sort((a, b) => (a.avg_rank ?? 99) - (b.avg_rank ?? 99))
    return (
      <div className="bar-chart">
        {sorted.map((r) => (
          <div className="bar-row" key={r.option_id}>
            <div className="bar-label">
              <span>{r.label}</span>
              <span>media: {r.avg_rank?.toFixed(1) ?? '-'}</span>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill"
                style={{
                  width: `${r.avg_rank ? ((results.length - r.avg_rank + 1) / results.length) * 100 : 0}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bar-chart">
      {results.map((r) => (
        <div className="bar-row" key={r.option_id}>
          <div className="bar-label">
            <span>{r.label}</span>
            <span>
              {r.count} {r.count === 1 ? 'voto' : 'votos'} ({total > 0 ? Math.round((r.count / total) * 100) : 0}%)
            </span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${(r.count / maxCount) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  )
}

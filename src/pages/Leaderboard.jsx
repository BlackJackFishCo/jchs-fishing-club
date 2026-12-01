import { useState } from 'react'
import { useRoster } from '../data/roster.js'
import { useSpeciesBoard, TOTAL_SPECIES } from '../data/species.js'
import './Leaderboard.css'

function ordinal(n) {
  const mod100 = n % 100
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`
  switch (n % 10) {
    case 1:
      return `${n}st`
    case 2:
      return `${n}nd`
    case 3:
      return `${n}rd`
    default:
      return `${n}th`
  }
}

function SpeciesModal({ angler, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <h3>{angler.name}</h3>

        <div className="modal__divider">Species Caught ({angler.speciesCaught.length})</div>

        <ul className="leaderboard-row__species">
          {angler.speciesCaught.map((species) => (
            <li key={species}>{species}</li>
          ))}
        </ul>

        <div className="modal__actions">
          <button type="button" className="btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  )
}

function Leaderboard() {
  const { roster, loading: rosterLoading } = useRoster()
  const { board, loading: boardLoading } = useSpeciesBoard()
  const loading = rosterLoading || boardLoading
  const [expandedAngler, setExpandedAngler] = useState(null)

  const allCatches = board.flatMap((entry) =>
    entry.submissions.map((sub) => ({ ...sub, species: entry.species })),
  )

  const rows = roster
    .filter((r) => r.active)
    .map((r) => {
      const caught = allCatches.filter((c) => c.anglerId === r.id)
      const speciesCaught = [...new Map(caught.map((c) => [c.speciesId, c.species])).values()].sort(
        (a, b) => a.localeCompare(b),
      )
      return { id: r.id, name: r.name, distinctSpecies: speciesCaught.length, speciesCaught }
    })
    .sort((a, b) => b.distinctSpecies - a.distinctSpecies || a.name.localeCompare(b.name))

  return (
    <div className="page leaderboard-page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Top Anglers</p>
          <h1 className="section-title">Club Leaderboard 2026-2027</h1>
          <p className="volunteer-page__intro">
            Rostered anglers ranked by how many of the {TOTAL_SPECIES} species they&apos;ve
            logged on the Species Catch List. We will have awards for the top three Club
            members at the end of the year.
          </p>
        </div>
        <div className="leaderboard-total-catches">
          <span className="leaderboard-total-catches__count">{allCatches.length}</span>
          <span className="leaderboard-total-catches__label">Total Catches</span>
        </div>
      </div>

      {loading ? (
        <p className="species-page__loading">Loading leaderboard…</p>
      ) : rows.length === 0 ? (
        <p className="admin-roster__empty">No anglers on the roster yet.</p>
      ) : (
        <ol className="leaderboard-list">
          {rows.map((r, i) => {
            const pct = Math.round((r.distinctSpecies / TOTAL_SPECIES) * 100)
            const hasCatches = r.speciesCaught.length > 0
            const isTop3 = i < 3 && hasCatches
            return (
              <li
                key={r.id}
                className={`leaderboard-row${isTop3 ? ' leaderboard-row--top3' : ''}${hasCatches ? ' leaderboard-row--clickable' : ''}`}
                onClick={hasCatches ? () => setExpandedAngler(r) : undefined}
                role={hasCatches ? 'button' : undefined}
                tabIndex={hasCatches ? 0 : undefined}
                onKeyDown={
                  hasCatches
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          setExpandedAngler(r)
                        }
                      }
                    : undefined
                }
              >
                <div className="leaderboard-row__top">
                  <span className={`leaderboard-row__rank${hasCatches ? '' : ' leaderboard-row__rank--empty'}`}>
                    {hasCatches ? ordinal(i + 1) : ''}
                  </span>
                  <span className="leaderboard-row__name">{r.name}</span>
                  <span className="leaderboard-row__bar">
                    <span className="leaderboard-row__fill" style={{ width: `${pct}%` }} />
                  </span>
                  <span className="leaderboard-row__count">
                    {r.distinctSpecies} <span>/ {TOTAL_SPECIES}</span>
                  </span>
                </div>

                <p className="leaderboard-row__hint">
                  {hasCatches
                    ? `${r.speciesCaught.length} species caught — tap to view`
                    : 'No catches logged yet.'}
                </p>
              </li>
            )
          })}
        </ol>
      )}

      {expandedAngler && (
        <SpeciesModal angler={expandedAngler} onClose={() => setExpandedAngler(null)} />
      )}
    </div>
  )
}

export default Leaderboard

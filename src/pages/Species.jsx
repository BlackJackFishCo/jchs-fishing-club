import { useEffect, useRef, useState } from 'react'
import { TOTAL_SPECIES, CATEGORIES, useSpeciesBoard, addSubmission, removeSubmission } from '../data/species.js'
import { useRoster } from '../data/roster.js'
import { useAdminAuth } from '../data/auth.js'
import snookGauge from '../assets/snook-ticker-gauge.png'
import './Species.css'

const UPLOAD_PASSCODE = '2026'

const PREFERS_REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

const RULES_MOBILE_BREAKPOINT = 700

// Collapses the FWC rules into a tap-to-open box on mobile only; desktop
// always shows the full list as a static box, same as before.
function useIsMobileRules() {
  const [isMobile, setIsMobile] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia(`(max-width: ${RULES_MOBILE_BREAKPOINT}px)`).matches,
  )

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined
    const mq = window.matchMedia(`(max-width: ${RULES_MOBILE_BREAKPOINT}px)`)
    const handleChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', handleChange)
    return () => mq.removeEventListener('change', handleChange)
  }, [])

  return isMobile
}

const CHALLENGE_RULES = [
  'All submitted fish must have been caught by a student angler enrolled in the fishing club.',
  'All fish submitted must be clearly identifiable to be an approved catch.',
  { text: 'The club member must be clearly visible in the photo with the fish.', bold: true },
  'After documenting the catch all fish submitted must be immediately released alive in the same water system where they were caught unless legally harvesting to eat.',
  'Length and width measurements are not required.',
  {
    text: 'All submitted fish must be caught during the school year. Fish caught before the start of the Club September 24, 2026 will not be accepted.',
    bold: true,
  },
  'Fish must be caught in Florida state waters, in federal waters extending directly outward of Florida state line boundaries or landed in Florida.',
  'Any club member who submits fish caught by a student not enrolled in the club, uses photos from the internet or generative AI platforms to submit catches as their own will be disqualified.',
  { text: 'Fish pictures will be disqualified if rules are not followed.' },
]

function ChallengeRuleItem({ rule }) {
  if (typeof rule === 'string') return rule
  const text = rule.bold ? <strong>{rule.text}</strong> : rule.text
  return <span className="species-rules__highlight">{text}</span>
}

function CatchModal({ entry, isAdmin, roster, onClose }) {
  const [anglerId, setAnglerId] = useState('')
  const [date, setDate] = useState('')
  const [file, setFile] = useState(null)
  const [previewUrl, setPreviewUrl] = useState('')
  const [passcode, setPasscode] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState(null)
  const [brokenPhotoIds, setBrokenPhotoIds] = useState(() => new Set())

  const handlePhoto = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    setFile(f)
    setPreviewUrl(URL.createObjectURL(f))
  }

  const addCatch = async (e) => {
    e.preventDefault()
    if (!file || !anglerId) return
    if (passcode !== UPLOAD_PASSCODE) {
      setError('Incorrect passcode.')
      return
    }
    setBusy(true)
    setError('')
    try {
      const anglerName = roster.find((r) => r.id === anglerId)?.name || anglerId
      await addSubmission(entry.id, { anglerId, angler: anglerName, date, file })
      setAnglerId('')
      setDate('')
      setFile(null)
      setPreviewUrl('')
      setPasscode('')
    } catch (err) {
      setError(err.message || 'Could not add catch. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const deleteCatch = async (submissionId, photoPath) => {
    if (deletingId) return
    if (!window.confirm('Remove this catch? This cannot be undone.')) return
    setDeletingId(submissionId)
    setError('')
    try {
      await removeSubmission(submissionId, photoPath)
    } catch (err) {
      setError(err?.message || 'Could not remove that catch. Try again.')
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <h3>
          {entry.species}
          <span className="modal__category">{entry.category}</span>
        </h3>

        <div className="modal__divider">Catches Logged ({entry.submissions.length})</div>

        {entry.submissions.length > 0 && (
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'block' }}>
            {entry.submissions.map((sub, i) => {
              const key = sub.id || `${sub.anglerId || 'unknown'}-${i}`
              const photoBroken = brokenPhotoIds.has(key)
              return (
                <li
                  key={key}
                  style={{
                    display: 'table',
                    width: '100%',
                    tableLayout: 'fixed',
                    background: '#15181d',
                    border: '1px solid #7a6418',
                    borderRadius: '8px',
                    padding: '8px',
                    marginBottom: '10px',
                  }}
                >
                  <div style={{ display: 'table-row' }}>
                    <div style={{ display: 'table-cell', width: 52, verticalAlign: 'middle' }}>
                      {sub.photo && !photoBroken ? (
                        <img
                          src={sub.photo}
                          alt={entry.species}
                          onError={() =>
                            setBrokenPhotoIds((prev) => new Set(prev).add(key))
                          }
                          style={{
                            display: 'block',
                            width: '44px',
                            height: '44px',
                            objectFit: 'cover',
                            borderRadius: '6px',
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            width: '44px',
                            height: '44px',
                            border: '1px dashed #7a6418',
                            borderRadius: '6px',
                            color: '#999',
                            fontSize: '9px',
                            textAlign: 'center',
                            lineHeight: '44px',
                          }}
                        >
                          No photo
                        </div>
                      )}
                    </div>
                    <div style={{ display: 'table-cell', verticalAlign: 'middle', padding: '0 10px' }}>
                      <div style={{ color: '#ffffff', fontSize: '14px', fontWeight: 600 }}>
                        {sub.angler || 'Angler not logged'}
                      </div>
                      <div style={{ color: '#aaaaaa', fontSize: '12px' }}>
                        {sub.date || 'No date logged'}
                      </div>
                    </div>
                    {isAdmin && (
                      <div style={{ display: 'table-cell', width: 40, verticalAlign: 'middle', textAlign: 'right' }}>
                        <button
                          type="button"
                          aria-label="Remove this catch"
                          disabled={deletingId === sub.id}
                          onClick={() => deleteCatch(sub.id, sub.photoPath)}
                          style={{
                            background: '#2a1414',
                            border: '1px solid #c0392b',
                            color: '#ff4d4d',
                            fontSize: '18px',
                            fontWeight: 700,
                            lineHeight: 1,
                            cursor: 'pointer',
                            padding: '6px 10px',
                            borderRadius: '6px',
                          }}
                        >
                          {deletingId === sub.id ? '…' : '×'}
                        </button>
                      </div>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        <form className="modal__add-form" onSubmit={addCatch}>
          <div className="modal__divider">Add a Catch</div>

          {roster.length === 0 ? (
            <p className="modal__note">
              No roster entries yet. Ask a club admin to add anglers before catches can be logged.
            </p>
          ) : (
            <fieldset className="species-angler-picker">
              <legend>Angler</legend>
              {roster.map((r) => (
                <label key={r.id} className="species-angler-picker__option">
                  <input
                    type="radio"
                    name="angler"
                    value={r.id}
                    checked={anglerId === r.id}
                    onChange={() => setAnglerId(r.id)}
                    required
                  />
                  <span className="species-angler-picker__name">{r.name}</span>
                </label>
              ))}
            </fieldset>
          )}

          <label className="field">
            <span>Date caught</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>

          <label className="field">
            <span>Photo</span>
            <input type="file" accept="image/*" onChange={handlePhoto} required />
          </label>

          {previewUrl && <img className="modal__preview" src={previewUrl} alt="New catch preview" />}

          <label className="field">
            <span>Passcode</span>
            <input
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              required
            />
          </label>

          {error && <p className="modal__error">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="btn" onClick={onClose}>
              Done
            </button>
            <button
              type="submit"
              className="btn btn-solid"
              disabled={busy || !file || !anglerId || !passcode}
            >
              {busy ? 'Uploading…' : 'Add Catch'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function SpeciesCard({ entry, onEdit }) {
  const submissions = entry.submissions
  const [activeIndex, setActiveIndex] = useState(0)
  const active = submissions[activeIndex] ?? submissions[submissions.length - 1]
  const isPulsing = submissions.length > 1 && !PREFERS_REDUCED_MOTION

  return (
    <button
      className={`species-card card ${submissions.length > 0 ? 'is-caught' : ''}`}
      onClick={() => onEdit(entry)}
    >
      <div className="species-card__thumb">
        {submissions.length > 0 ? (
          <img
            key={active.id}
            className={`species-card__photo${isPulsing ? ' species-card__photo--pulsing' : ''}`}
            src={active.photo}
            alt={entry.species}
            onAnimationEnd={
              isPulsing ? () => setActiveIndex((i) => (i + 1) % submissions.length) : undefined
            }
          />
        ) : (
          <span className="species-card__placeholder">#{entry.id}</span>
        )}
        {submissions.length > 0 && <span className="species-card__badge">Caught</span>}
        {submissions.length > 1 && (
          <span className="species-card__count">
            {activeIndex + 1} / {submissions.length}
          </span>
        )}
      </div>
      <div className="species-card__body">
        <strong>{entry.species}</strong>
        {active ? (
          <>
            <span>{active.angler || 'Angler not logged'}</span>
            <span className="species-card__date">{active.date || 'No date logged'}</span>
          </>
        ) : (
          <span>No catches logged yet</span>
        )}
      </div>
    </button>
  )
}

function CategorySection({ category, entries, onEdit, headerRight }) {
  return (
    <section className="species-category">
      <div className="species-category__head">
        <h2 className="species-category__title">
          {category} - Log Your Catch Here - Click on Species Caught
        </h2>
        {headerRight}
      </div>
      <div className="species-grid">
        {entries.map((entry) => (
          <SpeciesCard key={entry.id} entry={entry} onEdit={onEdit} />
        ))}
      </div>
    </section>
  )
}

function Species() {
  const { board, loading } = useSpeciesBoard()
  const { roster } = useRoster()
  const { isAdmin } = useAdminAuth()
  const [editingId, setEditingId] = useState(null)
  const [viewAnglerId, setViewAnglerId] = useState('')
  const viewFilterRef = useRef(null)
  const isMobileRules = useIsMobileRules()
  const activeRoster = roster.filter((r) => r.active)
  const editing = editingId ? board.find((r) => r.id === editingId) : null
  const viewingLabel = viewAnglerId
    ? activeRoster.find((r) => r.id === viewAnglerId)?.name || 'All Participants'
    : 'All Participants'

  const selectViewAngler = (id) => {
    setViewAnglerId(id)
    if (viewFilterRef.current) viewFilterRef.current.open = false
  }

  const displayBoard = viewAnglerId
    ? board.map((entry) => ({
        ...entry,
        submissions: entry.submissions.filter((sub) => sub.anglerId === viewAnglerId),
      }))
    : board
  const caughtCount = displayBoard.filter((r) => r.submissions.length > 0).length
  const pct = Math.round((caughtCount / TOTAL_SPECIES) * 100)

  const viewingFilter = (
    <details className="species-filter-details" ref={viewFilterRef}>
      <summary className="species-filter-summary">
        <span>
          Viewing: <strong>{viewingLabel}</strong>
        </span>
        <svg
          className="species-rules__chevron"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <path
            d="M6 9l6 6 6-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </summary>
      <fieldset className="species-angler-picker">
        <legend>Viewing</legend>
        <label className="species-angler-picker__option">
          <input
            type="radio"
            name="viewAngler"
            value=""
            checked={viewAnglerId === ''}
            onChange={() => selectViewAngler('')}
          />
          <span className="species-angler-picker__name">All Participants</span>
        </label>
        {activeRoster.map((r) => (
          <label key={r.id} className="species-angler-picker__option">
            <input
              type="radio"
              name="viewAngler"
              value={r.id}
              checked={viewAnglerId === r.id}
              onChange={() => selectViewAngler(r.id)}
            />
            <span className="species-angler-picker__name">{r.name}</span>
          </label>
        ))}
      </fieldset>
    </details>
  )

  return (
    <div className="page species-page">
      <div className="species-page__head">
        <div>
          <p className="eyebrow">Species Challenge</p>
          <h1 className="section-title">Club Species List 2026 - 2027</h1>
          <p className="species-page__intro">
            Click any card to log a catch — species, angler, date, and a photo. This board
            tracks progress towards all {TOTAL_SPECIES} species selected by the FWC for the
            club. The club must collectively catch 30 out of {TOTAL_SPECIES} species to be
            awarded 150 points towards the FWC Challenge competition.
          </p>
        </div>
      </div>

      <div className="ticker card">
        <div className="ticker__count">
          {caughtCount} <span>/ {TOTAL_SPECIES}</span>
        </div>
        <div className="ticker__bar-wrap">
          <div className="ticker__bar">
            <div className="ticker__fill" style={{ width: `${pct}%` }} />
          </div>
          <img
            className="ticker__gauge"
            src={snookGauge}
            alt=""
            style={{ left: `${pct}%` }}
          />
        </div>
        <div className="ticker__pct">{pct}% complete</div>
      </div>

      <section className="species-rules card">
        <div className="species-rules__layout">
          <div className="species-rules__content">
            {isMobileRules ? (
              <details className="species-rules__details">
                <summary className="species-rules__summary">
                  <h2>FWC - Fishing Challenge Rules</h2>
                  <svg
                    className="species-rules__chevron"
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 9l6 6 6-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <ul>
                  {CHALLENGE_RULES.map((rule) => (
                    <li key={rule.text || rule}>
                      <ChallengeRuleItem rule={rule} />
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <>
                <h2>FWC - Fishing Challenge Rules</h2>
                <ul>
                  {CHALLENGE_RULES.map((rule) => (
                    <li key={rule.text || rule}>
                      <ChallengeRuleItem rule={rule} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="species-rules__side">
            <a
              className="fish-id-box"
              href="https://myfwc.com/wildlifehabitats/profiles/#!categoryid=1306&subcategoryid=&status="
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg className="fish-id-box__icon" viewBox="0 0 64 64" aria-hidden="true">
                <line
                  x1="41"
                  y1="41"
                  x2="57"
                  y2="57"
                  stroke="#0d0d0d"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <line
                  x1="41"
                  y1="41"
                  x2="57"
                  y2="57"
                  stroke="#3a3a3a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="26" cy="26" r="18" fill="rgba(173, 216, 230, 0.25)" />
                <circle cx="26" cy="26" r="18" fill="none" stroke="#e8e8e8" strokeWidth="4.5" />
                <circle cx="26" cy="26" r="18" fill="none" stroke="#8a8a8a" strokeWidth="1.5" />
                <ellipse
                  cx="19"
                  cy="18"
                  rx="6"
                  ry="3"
                  fill="rgba(255,255,255,0.65)"
                  transform="rotate(-35 19 18)"
                />
              </svg>
              <span className="fish-id-box__label">FISH ID HELP</span>
            </a>
          </div>
        </div>
      </section>

      {loading ? (
        <p className="species-page__loading">Loading catch board…</p>
      ) : (
        CATEGORIES.map((category, i) => (
          <CategorySection
            key={category}
            category={category}
            entries={displayBoard.filter((r) => r.category === category)}
            onEdit={(entry) => setEditingId(entry.id)}
            headerRight={i === 0 ? viewingFilter : undefined}
          />
        ))
      )}

      {editing && (
        <CatchModal
          entry={editing}
          isAdmin={isAdmin}
          roster={activeRoster}
          onClose={() => setEditingId(null)}
        />
      )}
    </div>
  )
}

export default Species

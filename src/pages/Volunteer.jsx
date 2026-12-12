import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import mangLogo from '../assets/sponsor-mang.png'
import seaSafeLogo from '../assets/sponsor-project-seasafe.png'
import waterwayCleanupFlyer from '../assets/waterway-cleanup-flyer.jpg'
import waterwayCleanupPhoto from '../assets/waterway-cleanup-photo.jpg'
import kidsFishingClinicPhoto from '../assets/kids-fishing-clinic-2026.jpg'
import { useRoster } from '../data/roster.js'
import { useAdminAuth } from '../data/auth.js'
import { useTrashLog, addTrashEntry, removeTrashEntry } from '../data/trashLog.js'
import './Volunteer.css'

const PREFERS_REDUCED_MOTION =
  typeof window !== 'undefined' && window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false

const projects = [
  {
    title: 'Kids Fishing Clinic',
    status: '8am-11am, November 28, 2026',
    location: 'Vero Beach, FL',
    hours: '3 Service Hours',
    photo: kidsFishingClinicPhoto,
    photoAlt: 'Kids Fishing Clinic 2026 collage of club members fishing with local kids',
  },
  {
    title: 'Virtual Waterway Clean-up',
    status: 'December 2026',
    location: 'Florida',
    description:
      'For the Month of December we will have a Virtual Waterway Clean-up. You can go by yourself or with friends to clean up our waterways. Please look at the tips in the PDF File. When finished log one picture of trash collected just like a caught fish here.',
    hours: '1 Service Hour',
    trashLog: true,
    flyer: '/jchsfc-waterway-cleanup-flyer.pdf',
    flyerImage: waterwayCleanupFlyer,
    flyerAlt: 'Virtual Meetup Waterway Cleanup instructions flyer',
  },
  {
    // Full-width card between the first and second row.
    key: 'waterway-cleanup-wide',
    wide: true,
    title: 'Virtual Waterway Clean-up',
    status: 'December 2026',
    location: 'Florida',
    description:
      'For the Month of December we will have a Virtual Waterway Clean-up. You can go by yourself or with friends to clean up our waterways. Please look at the tips in the PDF File. When finished log one picture of trash collected just like a caught fish here.',
    hours: '1 Service Hour',
    trashLog: true,
    widePhoto: waterwayCleanupPhoto,
    widePhotoAlt: 'Waterway Clean-Up, any day in December: log your trash and earn 1 service hour',
    flyer: '/jchsfc-waterway-cleanup-flyer.pdf',
    flyerImage: waterwayCleanupFlyer,
    flyerAlt: 'Virtual Meetup Waterway Cleanup instructions flyer',
  },
  {
    title: 'Project SeaSafe 2027',
    status: 'April 22-25, 2027',
    location: 'Grant, FL',
    description:
      'Join Star brite’s Project SeaSafe initiative for a hands-on push to clean and protect our local waterways, shorelines, and wildlife.',
    hours: 'Service hours available',
    sponsors: [
      {
        logo: seaSafeLogo,
        alt: 'Star brite Project SeaSafe logo',
        href: 'https://www.projectseasafe.com/',
      },
    ],
  },
  {
    title: 'Mangrove Restoration Days',
    status: 'Date TBD',
    location: 'West Palm Beach, FL',
    description:
      'Working with local conservation partners to plant and maintain mangroves, which provide critical nursery habitat for snook, redfish, and juvenile game fish.',
    hours: 'Service hours available',
    sponsors: [
      {
        logo: mangLogo,
        alt: 'MANG logo',
        href: 'https://www.manggear.com/pages/our-mission',
      },
    ],
  },
]

function TrashPhotoThumb({ entries }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const active = entries[activeIndex] ?? entries[entries.length - 1]
  const isPulsing = entries.length > 1 && !PREFERS_REDUCED_MOTION

  return (
    <div className="volunteer-card__thumb">
      {active ? (
        <img
          key={active.id}
          className={`volunteer-card__thumb-photo${isPulsing ? ' volunteer-card__thumb-photo--pulsing' : ''}`}
          src={active.photo}
          alt="Trash collected by a club member"
          onAnimationEnd={
            isPulsing ? () => setActiveIndex((i) => (i + 1) % entries.length) : undefined
          }
        />
      ) : (
        <span className="volunteer-card__thumb-placeholder">No trash logged yet</span>
      )}
      <span className="volunteer-card__thumb-badge">Trash</span>
      {entries.length > 1 && (
        <span className="volunteer-card__thumb-count">
          {activeIndex + 1} / {entries.length}
        </span>
      )}
    </div>
  )
}

function FlyerThumb({ image, href, alt }) {
  return (
    <a
      className="volunteer-card__thumb volunteer-card__flyer-thumb"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
    >
      <img src={image} alt={alt} />
      <span className="volunteer-card__thumb-badge">PDF</span>
    </a>
  )
}

function TrashLogModal({ entries, loading, onClose }) {
  const { roster } = useRoster()
  const { isAdmin } = useAdminAuth()
  const activeRoster = roster.filter((r) => r.active)

  const [anglerId, setAnglerId] = useState('')
  const [date, setDate] = useState('')
  const [files, setFiles] = useState([])
  const [previewUrls, setPreviewUrls] = useState([])
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const handlePhoto = (e) => {
    const picked = Array.from(e.target.files || [])
    if (picked.length === 0) return
    setFiles(picked)
    setPreviewUrls(picked.map((f) => URL.createObjectURL(f)))
  }

  const addEntry = async (e) => {
    e.preventDefault()
    if (files.length === 0 || !anglerId) return
    setBusy(true)
    setError('')
    try {
      const anglerName = activeRoster.find((r) => r.id === anglerId)?.name || anglerId
      await Promise.all(
        files.map((file) => addTrashEntry({ anglerId, angler: anglerName, date, file })),
      )
      setAnglerId('')
      setDate('')
      setFiles([])
      setPreviewUrls([])
    } catch (err) {
      setError(err.message || 'Could not log trash. Try again.')
    } finally {
      setBusy(false)
    }
  }

  const deleteEntry = async (entryId, photoPath) => {
    try {
      await removeTrashEntry(entryId, photoPath)
    } catch {
      setError('Could not remove that entry. Try again.')
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal card" onClick={(e) => e.stopPropagation()}>
        <h3>Virtual Waterway Clean-up</h3>

        <div className="modal__divider">Trash Logged ({entries.length})</div>

        {loading ? (
          <p className="modal__note">Loading…</p>
        ) : entries.length > 0 ? (
          <ul className="modal__catch-list">
            {entries.map((entry) => (
              <li key={entry.id} className="modal__catch-row">
                <img src={entry.photo} alt="Logged trash" />
                <div className="modal__catch-info">
                  <strong>{entry.angler || 'Angler not logged'}</strong>
                  <span>{entry.date || 'No date logged'}</span>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    className="modal__catch-remove"
                    aria-label="Remove this entry"
                    onClick={() => deleteEntry(entry.id, entry.photoPath)}
                  >
                    ×
                  </button>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="modal__note">No trash logged yet.</p>
        )}

        <form className="modal__add-form" onSubmit={addEntry}>
          <div className="modal__divider">Log Trash</div>

          {activeRoster.length === 0 ? (
            <p className="modal__note">
              No roster entries yet. Ask a club admin to add anglers before trash can be logged.
            </p>
          ) : (
            <fieldset className="species-angler-picker">
              <legend>Club Member</legend>
              {activeRoster.map((r) => (
                <label key={r.id} className="species-angler-picker__option">
                  <input
                    type="radio"
                    name="trashAngler"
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
            <span>Date collected</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>

          <label className="field">
            <span>Photos</span>
            <input type="file" accept="image/*" multiple onChange={handlePhoto} required />
          </label>

          {previewUrls.length > 0 && (
            <div className="modal__preview-grid">
              {previewUrls.map((url) => (
                <img key={url} className="modal__preview" src={url} alt="New trash preview" />
              ))}
            </div>
          )}

          {error && <p className="modal__error">{error}</p>}

          <div className="modal__actions">
            <button type="button" className="btn" onClick={onClose}>
              Done
            </button>
            <button
              type="submit"
              className="btn btn-solid"
              disabled={busy || files.length === 0 || !anglerId}
            >
              {busy
                ? 'Uploading…'
                : files.length > 1
                  ? `Log ${files.length} Photos`
                  : 'Log Trash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

function Volunteer() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [trashModalOpen, setTrashModalOpen] = useState(() => searchParams.get('logTrash') === '1')
  const { entries: trashEntries, loading: trashLoading } = useTrashLog()

  useEffect(() => {
    if (searchParams.get('logTrash')) {
      setSearchParams(
        (prev) => {
          prev.delete('logTrash')
          return prev
        },
        { replace: true },
      )
    }
  }, [searchParams, setSearchParams])

  return (
    <div className="page volunteer-page">
      <div className="page-head">
        <div>
          <p className="eyebrow">Give Back</p>
          <h1 className="section-title">Volunteer Events 2026-2027</h1>
          <p className="volunteer-page__intro">
            The JCHS Fishing Club is committed to protecting the waters we fish. Below are
            our ongoing and upcoming volunteer projects &mdash; details and sign-ups will be
            posted here as dates are confirmed.
          </p>
        </div>
      </div>

      <div className="volunteer-grid">
        {projects.map((p) => (
          <article
            key={p.key || p.title}
            className={`volunteer-card card${p.wide ? ' volunteer-card--wide' : ''}${p.trashLog ? ' volunteer-card--clickable' : ''}`}
            onClick={p.trashLog ? () => setTrashModalOpen(true) : undefined}
            role={p.trashLog ? 'button' : undefined}
            tabIndex={p.trashLog ? 0 : undefined}
            onKeyDown={
              p.trashLog
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setTrashModalOpen(true)
                    }
                  }
                : undefined
            }
          >
            <div className="calendar-card__top-row">
              <span className="volunteer-card__status">{p.status}</span>
              {p.location && <span className="volunteer-card__location">{p.location}</span>}
            </div>
            <h3>{p.title}</h3>
            {p.photo && (
              <img className="volunteer-card__photo" src={p.photo} alt={p.photoAlt || p.title} />
            )}
            {p.wide && (
              <div className="volunteer-card__wide-media">
                <img
                  className="volunteer-card__wide-photo"
                  src={p.widePhoto}
                  alt={p.widePhotoAlt}
                />
                <FlyerThumb image={p.flyerImage} href={p.flyer} alt={p.flyerAlt} />
                {!trashLoading && (
                  <div className="volunteer-card__media-trash">
                    <TrashPhotoThumb entries={trashEntries} />
                    <button
                      type="button"
                      className="btn btn-solid volunteer-card__log-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        setTrashModalOpen(true)
                      }}
                    >
                      Log Trash Here
                    </button>
                  </div>
                )}
              </div>
            )}
            {!p.wide && (p.trashLog || p.flyerImage) && (
              <div className="volunteer-card__media">
                {p.trashLog && !trashLoading && (
                  <div className="volunteer-card__media-trash">
                    <TrashPhotoThumb entries={trashEntries} />
                    <button
                      type="button"
                      className="btn btn-solid volunteer-card__log-btn"
                      onClick={(e) => {
                        e.stopPropagation()
                        setTrashModalOpen(true)
                      }}
                    >
                      Log Trash Here
                    </button>
                  </div>
                )}
                {p.flyerImage && p.sponsors && (
                  <div className="volunteer-card__media-sponsors">
                    {p.sponsors.map((sponsor) => (
                      <a
                        key={sponsor.alt}
                        className="volunteer-card__sponsor"
                        href={sponsor.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={sponsor.alt}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <img src={sponsor.logo} alt={sponsor.alt} />
                      </a>
                    ))}
                  </div>
                )}
                {p.flyerImage && (
                  <FlyerThumb image={p.flyerImage} href={p.flyer} alt={p.flyerAlt} />
                )}
              </div>
            )}
            {p.description && <p>{p.description}</p>}
            {p.agenda && (
              <ul className="volunteer-card__agenda">
                {p.agenda.map((item) => (
                  <li key={item.href || item}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.text}
                      </a>
                    ) : (
                      item
                    )}
                  </li>
                ))}
              </ul>
            )}
            <span className="volunteer-card__hours">{p.hours}</span>
            {p.sponsors && !p.flyerImage && (
              <div className="volunteer-card__sponsors">
                {p.sponsors.map((sponsor) =>
                  sponsor.href ? (
                    <a
                      key={sponsor.alt}
                      className="volunteer-card__sponsor"
                      href={sponsor.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={sponsor.alt}
                    >
                      <img src={sponsor.logo} alt={sponsor.alt} className={sponsor.imgClassName} />
                    </a>
                  ) : (
                    <span key={sponsor.alt} className="volunteer-card__sponsor">
                      <img src={sponsor.logo} alt={sponsor.alt} className={sponsor.imgClassName} />
                    </span>
                  ),
                )}
              </div>
            )}
          </article>
        ))}
      </div>

      <section className="card volunteer-cta">
        <h3>Have an idea or want to help organize a project?</h3>
        <p>Talk to your club officers to get a project added to this page.</p>
      </section>

      {trashModalOpen && (
        <TrashLogModal
          entries={trashEntries}
          loading={trashLoading}
          onClose={() => setTrashModalOpen(false)}
        />
      )}
    </div>
  )
}

export default Volunteer

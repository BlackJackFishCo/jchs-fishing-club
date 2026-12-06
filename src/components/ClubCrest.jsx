import { Link } from 'react-router-dom'
import logo from '../assets/logo-hero.png'
import './ClubCrest.css'

const ALT = 'John Carroll High School Fishing Club crest'

// The club crest with its glow, sized the same everywhere it appears
// (club home page hero and the Inshore Slam page).
function ClubCrest({ to, label, className = '' }) {
  const classes = `club-crest ${className}`.trim()
  const img = <img src={logo} alt={ALT} />

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={label}>
        {img}
      </Link>
    )
  }

  return <span className={classes}>{img}</span>
}

export default ClubCrest

// Club social media pages. Leave a URL empty ('') to show its icon without a link.
export const CLUB_FACEBOOK_URL = ''
export const CLUB_INSTAGRAM_URL = ''

function SocialLink({ href, label, children }) {
  if (!href) {
    return (
      <span className="social-links__link social-links__link--pending" role="img" aria-label={label}>
        {children}
      </span>
    )
  }
  return (
    <a
      className="social-links__link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <mask id="fb-cutout">
        <rect width="24" height="24" fill="#fff" />
        <path
          fill="#000"
          d="M15.6 15.47 16.13 12h-3.33V9.75c0-.95.47-1.88 1.95-1.88h1.51V4.92s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.66V12H6.01v3.47h3.04V24h3.75v-8.53h2.8Z"
        />
      </mask>
      <circle cx="12" cy="12" r="12" fill="currentColor" mask="url(#fb-cutout)" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <mask id="ig-cutout">
        <rect width="24" height="24" rx="6" fill="#fff" />
        <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#000" strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.4" fill="none" stroke="#000" strokeWidth="1.8" />
        <circle cx="16.3" cy="7.7" r="1.05" fill="#000" />
      </mask>
      <rect width="24" height="24" rx="6" fill="currentColor" mask="url(#ig-cutout)" />
    </svg>
  )
}

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`.trim()}>
      <SocialLink href={CLUB_FACEBOOK_URL} label="JCHS Fishing Club on Facebook">
        <FacebookIcon />
      </SocialLink>
      <SocialLink href={CLUB_INSTAGRAM_URL} label="JCHS Fishing Club on Instagram">
        <InstagramIcon />
      </SocialLink>
    </div>
  )
}

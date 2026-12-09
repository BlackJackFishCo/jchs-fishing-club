// Club social media pages. Update these URLs if the club's pages change.
export const CLUB_FACEBOOK_URL = 'https://www.facebook.com/'
export const CLUB_INSTAGRAM_URL = 'https://www.instagram.com/'

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="12" fill="#1877F2" />
      <path
        fill="#fff"
        d="M15.6 15.47 16.13 12h-3.33V9.75c0-.95.47-1.88 1.95-1.88h1.51V4.92s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.66V12H6.01v3.47h3.04V24a12.1 12.1 0 0 0 3.75 0v-8.53h2.8Z"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%">
          <stop offset="0" stopColor="#fdf497" />
          <stop offset="0.05" stopColor="#fdf497" />
          <stop offset="0.45" stopColor="#fd5949" />
          <stop offset="0.6" stopColor="#d6249f" />
          <stop offset="0.9" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-gradient)" />
      <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" strokeWidth="1.8" />
      <circle cx="16.3" cy="7.7" r="1.05" fill="#fff" />
    </svg>
  )
}

export default function SocialLinks({ className = '' }) {
  return (
    <div className={`social-links ${className}`.trim()}>
      <a
        className="social-links__link"
        href={CLUB_FACEBOOK_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JCHS Fishing Club on Facebook"
      >
        <FacebookIcon />
      </a>
      <a
        className="social-links__link"
        href={CLUB_INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="JCHS Fishing Club on Instagram"
      >
        <InstagramIcon />
      </a>
    </div>
  )
}

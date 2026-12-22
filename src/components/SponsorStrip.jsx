import offTheGridLogo from '../assets/sponsor-off-the-grid.png'
import dancoLogo from '../assets/sponsor-danco.png'
import nlbnLogo from '../assets/sponsor-nlbn.png'
import captainsForCleanWaterLogo from '../assets/sponsor-captains-for-clean-water.png'
import fwcLogo from '../assets/fwc-logo.png'
import ccaStarLogo from '../assets/sponsor-cca-star.png'
import doaLuresLogo from '../assets/sponsor-doa-lures.png'
import shurholdLogo from '../assets/sponsor-shurhold.png'
import blackPearlMetalLogo from '../assets/sponsor-black-pearl-metal.png'
import sailfishBrewingLogo from '../assets/sponsor-sailfish-brewing.png'
import './SponsorStrip.css'

// White wave with a yellow accent. Sits on top of whatever is above the white sponsor section.
export function SponsorWave({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,22 Q180,48 280,65 Q380,82 500,72 Q620,62 720,42 Q820,22 930,34 Q1040,46 1150,57 Q1260,68 1350,63 L1440,58 L1440,100 L0,100 Z"
        fill="#ffffff"
      />
      <path
        d="M0,18 Q180,37.9 280,52 Q380,66.2 500,54.3 Q620,42.4 720,22.4 Q820,2.4 930,16.1 Q1040,29.7 1150,43.8 Q1260,57.9 1350,56 L1440,54 L1440,54 Q1260,61.7 1150,49.5 Q1040,37.4 930,24.8 Q820,12.1 720,32.1 Q620,52.1 500,62.8 Q380,73.6 280,57.6 Q180,41.7 90,29.9 L0,18 Z"
        fill="rgba(245, 197, 24, 0.35)"
      />
    </svg>
  )
}

// Sponsor logos shown at the bottom of the club home page and the Inshore Slam home tab.
// Edit this one list to update both pages.
export function SponsorLogos() {
  return (
    <div className="home-sponsor-strip__row">
      <a
        href="https://myfwc.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Florida Fish and Wildlife Conservation Commission website"
        className="home-sponsor-strip__logo"
      >
        <img
          className="home-sponsor-strip__logo--fwc"
          src={fwcLogo}
          alt="Florida Fish and Wildlife Conservation Commission logo"
        />
      </a>

      <a
        href="https://www.instagram.com/offthegridjohn/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="John Off The Grid on Instagram"
        className="home-sponsor-strip__logo"
      >
        <img src={offTheGridLogo} alt='John "Off The Grid" logo' />
      </a>

      <a
        href="https://nlbn.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="NLBN - No Live Bait Needed website"
        className="home-sponsor-strip__logo"
      >
        <img
          className="home-sponsor-strip__logo--nlbn"
          src={nlbnLogo}
          alt="NLBN - No Live Bait Needed logo"
        />
      </a>

      <a
        href="https://www.dancopliers.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Danco Pliers website"
        className="home-sponsor-strip__logo"
      >
        <img src={dancoLogo} alt="Danco Pliers logo" />
      </a>

      <a
        href="https://captainsforcleanwater.org/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Captains for Clean Water website"
        className="home-sponsor-strip__logo"
      >
        <img
          className="home-sponsor-strip__logo--cfcw"
          src={captainsForCleanWaterLogo}
          alt="Captains for Clean Water logo"
        />
      </a>

      <a
        href="https://ccaflstar.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="CCA Florida STAR Tournament website"
        className="home-sponsor-strip__logo"
      >
        <img src={ccaStarLogo} alt="CCA Florida STAR presented by Yamaha logo" />
      </a>

      <a
        href="https://www.doalures.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="D.O.A. Fishing Lures website"
        className="home-sponsor-strip__logo"
      >
        <img src={doaLuresLogo} alt="D.O.A. Fishing Lures logo" />
      </a>

      <a
        href="https://shurhold.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Shurhold website"
        className="home-sponsor-strip__logo"
      >
        <img
          className="home-sponsor-strip__logo--shurhold"
          src={shurholdLogo}
          alt="Shurhold logo"
        />
      </a>

      <div className="home-sponsor-strip__logo">
        <img src={blackPearlMetalLogo} alt="Black Pearl Metal logo" />
      </div>

      <a
        href="https://sailfishbrewingco.com/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Sailfish Brewing Company website"
        className="home-sponsor-strip__logo"
      >
        <img
          src={sailfishBrewingLogo}
          alt="Sailfish Brewing Company logo"
          className="home-sponsor-strip__logo--sailfish"
        />
      </a>
    </div>
  )
}

function SponsorStrip({ children }) {
  return (
    <section className="home-white-section">
      <SponsorLogos />
      {children}
    </section>
  )
}

export default SponsorStrip

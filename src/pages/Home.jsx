import { Link } from 'react-router-dom'
import logo from '../assets/logo-hero.png'
import SponsorStrip, { SponsorWave } from '../components/SponsorStrip.jsx'
import waterwayCleanupLogo from '../assets/waterway-cleanup-december-logo.png'
import heroBackgroundMobile from '../assets/mangrove-roots.jpg'
import heroBackgroundDesktop from '../assets/home-hero-desktop.jpg'
import './Home.css'

function Home() {
  return (
    <div className="page home">
      <section
        className="home-hero-banner"
        style={{
          '--home-hero-photo': `url(${heroBackgroundMobile})`,
          '--home-hero-photo-desktop': `url(${heroBackgroundDesktop})`,
        }}
      >
        <div className="home-hero-banner__content">
          <Link to="/species" className="hero__picture" aria-label="View the Species Catch List">
            <img src={logo} alt="John Carroll High School Fishing Club crest" />
          </Link>

          <div className="home-hero-banner__mission">
            <p className="eyebrow">Club Mission</p>
            <p className="mission__text">
              The John Carroll Fishing Club is a community for students who share a passion for
              fishing, the outdoors, and Florida&apos;s incredible aquatic environments. Our
              mission is to help students become confident, skilled, and conservation-minded
              anglers while building friendships and creating unforgettable experiences on the
              water.
            </p>
            <p className="mission__text">
              Through hands-on experiences and club activities, students will learn about ethical
              and responsible angling, fish conservation, Florida&apos;s aquatic habitats,
              fishing equipment, techniques, and the fundamentals of sport fishing. Whether
              you&apos;re an experienced angler or have never picked up a fishing rod,
              there&apos;s a place for you in our club!
            </p>
            <p className="mission__tagline">Learn. Fish. Conserve. Have Fun.</p>
          </div>

          <Link to="/species" className="home__log-catch btn btn-solid">
            Log Your Club Catch Here
          </Link>
        </div>

        <SponsorWave className="home-hero-banner__wave" />
      </section>

      <section className="home-trash-cta">
        <Link
          to="/volunteer?logTrash=1"
          aria-label="Log Your Trash Photos Here"
          className="home-trash-cta__logo-link"
        >
          <img
            src={waterwayCleanupLogo}
            alt="Waterway Clean-up December 2026"
            className="home-trash-cta__logo"
          />
        </Link>
        <Link to="/volunteer?logTrash=1" className="btn btn-solid home-trash-cta__link">
          Log Your Trash Photos Here
        </Link>
        <a
          href="/jchsfc-waterway-cleanup-flyer.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-solid home-trash-cta__link"
        >
          Learn How to Participate
        </a>
      </section>

      <SponsorStrip>
        <div className="home-quiet-links">
          <Link
            to="/tournament"
            className="admin-quiet-link"
            aria-label="John Carroll High School Inshore Slam"
          >
            SLAM
          </Link>
          <Link to="/admin" className="admin-quiet-link" aria-label="Admin access">
            Admin
          </Link>
        </div>
      </SponsorStrip>
    </div>
  )
}

export default Home

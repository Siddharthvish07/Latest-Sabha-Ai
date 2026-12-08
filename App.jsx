import heroImg from './assets/hero.png'
import HowItWorksSection from './components/HowItWorksSection'
import './App.css'

function App() {
  return (
    <main className="atcs-site">
      <header className="atcs-header">
        <a className="atcs-brand" href="#home" aria-label="ATCS home">
          <span className="atcs-brand-mark">A</span>
          <span>ATCS</span>
        </a>

        <nav className="atcs-nav" aria-label="Main navigation">
          <a href="#overview">Overview</a>
          <a href="#how-it-works">How it works</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="atcs-header-cta" href="#contact">
          Request a demo <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="atcs-hero" id="home">
        <div className="atcs-hero-copy">
          <p className="atcs-eyebrow">INTELLIGENT TRAFFIC MANAGEMENT</p>

          <h1>
            Smarter signals.
            <br />
            <span>Smoother journeys.</span>
          </h1>

          <p className="atcs-hero-description">
            An adaptive traffic control system that helps traffic teams
            respond to changing road conditions and manage intersections
            from one place.
          </p>

          <div className="atcs-hero-actions">
            <a className="atcs-button-primary" href="#contact">
              Request a demo <span aria-hidden="true">→</span>
            </a>
            <a className="atcs-button-text" href="#how-it-works">
              See how it works <span aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="atcs-hero-note">
            Built for traffic authorities and city operations teams
          </p>
        </div>

        <div className="atcs-hero-visual">
          <img
            src={heroImg}
            alt="Illustration representing the adaptive traffic control system"
          />
          <div className="atcs-visual-caption">
            <span className="atcs-live-dot" aria-hidden="true"></span>
            Adaptive traffic control
          </div>
        </div>
      </section>

      <section className="atcs-intro" id="overview">
        <p className="atcs-eyebrow">A BETTER VIEW OF EVERY JUNCTION</p>
        <h2>Traffic changes. Signal plans can respond.</h2>
        <p>
          ATCS brings traffic information and signal management together,
          helping operators understand conditions and make informed decisions.
        </p>
      </section>

      <HowItWorksSection />

      <section className="atcs-placeholder" id="features">
        <h2>Features</h2>
        <p>We’ll add your software’s confirmed features here.</p>
      </section>

      <section className="atcs-placeholder" id="contact">
        <h2>Talk to our team</h2>
        <p>We’ll add the contact details or enquiry form here.</p>
      </section>
    </main>
  )
}

export default App
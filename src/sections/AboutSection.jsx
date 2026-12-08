import trafficImage from '../assets/about-traffic.jpg'

function AboutSection() {
  return (
    <section className="about-section section-pad" id="about">
      <div className="container about-layout">
        <div className="about-copy">
          <div className="overview-intro">
            <h2>What is an Adaptive Traffic Control System?</h2>
          </div>
          <div className="overview-copy">
            <p>An Adaptive Traffic Control System (ATCS) is a centralized traffic management platform that helps authorized teams monitor road conditions and organize junction operations.</p>
            <p>ATCS brings junction information, connected camera views, signal plans, traffic demand analysis, and operational activity together in one place.</p>
            <p>Teams can use traffic information and simulation scenarios to support signal planning and day-to-day operational decisions.</p>
          </div>
        </div>
        <figure className="about-visual">
          <img src={trafficImage} alt="Aerial view of traffic moving through a multi-lane city junction" />
        </figure>
      </div>
    </section>
  )
}

export default AboutSection

import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { capabilities } from '../data/siteContent.js'
import dashboardImage from '../assets/feature-dashboard.jpg'
import cameraImage from '../assets/feature-cameras.jpg'
import junctionImage from '../assets/feature-junction.jpg'
import signalPlanImage from '../assets/feature-signal-plan.jpg'
import simulationImage from '../assets/feature-simulation.jpg'
import policeImage from '../assets/feature-police.jpg'

const featureImages = [
  { src: dashboardImage, alt: 'Analytics chart open on an operations computer' },
  { src: cameraImage, alt: 'Several roadside cameras mounted on an urban pole' },
  { src: junctionImage, alt: 'Busy city junction with vehicles and multiple lanes' },
  { src: signalPlanImage, alt: 'Traffic signal at a city intersection' },
  { src: simulationImage, alt: 'Aerial view of vehicles moving through a junction' },
  { src: policeImage, alt: 'Traffic officer coordinating vehicles at a city junction' },
]

const featureIcons = [
  <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><path d="M14 18h1.5l2-3 2.5 4" /></>,
  <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  <><path d="M12 3v18M3 12h18" /><path d="M8 8h2v2H8zm6 6h2v2h-2z" /></>,
  <><rect x="8" y="3" width="8" height="18" rx="4" /><circle cx="12" cy="7" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="12" cy="17" r="1.3" /></>,
  <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 5-6" /><path d="M16 7h3v3" /></>,
  <><path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6z" /><path d="M9 11a3 3 0 1 1 6 0v4H9zM12 15v2" /></>,
]

function FeatureIcon({ index }) {
  return (
    <span className="capability-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {featureIcons[index]}
      </svg>
    </span>
  )
}

function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const activeIndexRef = useRef(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    let frameId = 0

    const readProgress = () => {
      const viewportHeight = window.innerHeight
      const stickyHeight = Math.max(320, viewportHeight - 76)
      const scrollDistance = Math.max(1, section.offsetHeight - stickyHeight)
      return Math.min(1, Math.max(0, (76 - section.getBoundingClientRect().top) / scrollDistance))
    }

    const paintProgress = (progress) => {
      const track = trackRef.current
      if (track) track.style.transform = `translate3d(0, ${-progress * (capabilities.length - 1) / capabilities.length * 100}%, 0)`

      const nextIndex = Math.round(progress * (capabilities.length - 1))
      if (activeIndexRef.current !== nextIndex) {
        activeIndexRef.current = nextIndex
        setActiveIndex(nextIndex)
      }
    }

    const paintLatestProgress = () => {
      frameId = 0
      paintProgress(readProgress())
    }

    const updateFromScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(paintLatestProgress)
    }

    paintProgress(readProgress())
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      if (frameId) window.cancelAnimationFrame(frameId)
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
    }
  }, [])

  return (
    <section className="features-section section-pad" id="platform" ref={sectionRef}>
      <div className="features-scroll-stage" style={{ height: `${capabilities.length * 125}svh` }}>
        <div className="container features-sticky-content">
          <div className="features-heading">
            <SectionHeading align="center" title="Tools for Traffic Operations" description="Explore the six product features for monitoring cameras, managing junctions and signal plans, and evaluating traffic scenarios." />
          </div>
          <div className="features-layout">
            <div className="feature-visual">
              {featureImages.map((image, index) => (
                <img
                  className={activeIndex === index ? 'is-active' : ''}
                  key={image.src}
                  src={image.src}
                  alt={activeIndex === index ? image.alt : ''}
                  aria-hidden={activeIndex !== index}
                />
              ))}
              <div className="feature-visual-caption">
                <strong>{capabilities[activeIndex].title}</strong>
              </div>
            </div>
            <div className="feature-steps" aria-label="ATCS features">
              <div
                ref={trackRef}
                className="feature-card-track"
                aria-live="polite"
                aria-atomic="false"
              >
                {capabilities.map((item, index) => (
                  <div className="feature-step" key={item.number}>
                    <article
                      className={`capability-card${activeIndex === index ? ' is-active' : index > activeIndex ? ' is-pending' : ''}`}
                      aria-hidden={activeIndex !== index}
                    >
                      <FeatureIcon index={index} />
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                      <div className="feature-scroll-progress" aria-hidden="true">
                        <span style={{ width: `${((index + 1) / capabilities.length) * 100}%` }} />
                      </div>
                      <span className="feature-scroll-hint">Scroll to explore</span>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection


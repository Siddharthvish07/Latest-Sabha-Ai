import { useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { modules } from '../data/siteContent.js'
const moduleIcons = [
  <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M8 21h8m-4-4v4" /></>,
  <><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="3" /><circle cx="4" cy="4" r="1" /><circle cx="20" cy="20" r="1" /></>,
  <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z" /><path d="M4 5.5V21m7-14h5m-5 4h5" /></>,
  <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3" /></>,
  <><rect x="8" y="3" width="8" height="18" rx="3" /><circle cx="12" cy="7" r="1.3" /><circle cx="12" cy="12" r="1.3" /><circle cx="12" cy="17" r="1.3" /></>,
  <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 5-7" /><path d="M16 6h3v3" /></>,
  <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11" /><path d="m9 12 2 2 4-4" /></>,
  <><path d="M8 6h13M8 12h13M8 18h13" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
  <><circle cx="9" cy="8" r="3" /><path d="M3 20v-1a6 6 0 0 1 12 0v1zm13-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5v1h-3" /></>,
  <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.7a8 8 0 0 1-1.5.9L16 20.5h-3l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.7-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.7a8 8 0 0 1 1.5-.9L13 7.7h3l.3 1.8a8 8 0 0 1 1.5.9l1.7-.7 1.4 2.4-1.4 1.1a8 8 0 0 1-.1 1.8z" /></>,
]

function ModuleIcon({ index }) {
  return (
    <span className="module-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {moduleIcons[index]}
      </svg>
    </span>
  )
}

function ModulesSection() {
  const carouselRef = useRef(null)
  const activeIndexRef = useRef(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const goToIndex = (index) => {
    const carousel = carouselRef.current
    const card = carousel?.children[index]
    if (!carousel || !card) return
    carousel.scrollTo({
      left: card.offsetLeft - (carousel.clientWidth - card.clientWidth) / 2,
      behavior: 'smooth',
    })
  }

  const updateActiveIndex = () => {
    const carousel = carouselRef.current
    if (!carousel) return
    const center = carousel.scrollLeft + carousel.clientWidth / 2
    let closestIndex = 0
    let closestDistance = Infinity

    Array.from(carousel.children).forEach((card, index) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2
      const distance = Math.abs(center - cardCenter)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    if (activeIndexRef.current !== closestIndex) {
      activeIndexRef.current = closestIndex
      setActiveIndex(closestIndex)
    }
  }

  return (
    <section className="modules-section section-pad" id="modules">
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="PRODUCT MODULES"
          title="A Place for Every Operational Task."
          description="Explore the modules available to traffic operators and administrators."
        />
        <div className="modules-carousel-wrap">
          <button
            className="modules-carousel-arrow modules-carousel-arrow--previous"
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous module"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
          </button>
          <div
            className="modules-carousel"
            ref={carouselRef}
            onScroll={updateActiveIndex}
            aria-label="ATCS product modules"
            aria-roledescription="carousel"
          >
            {modules.map((module, index) => (
            <article
              className={`module-card${activeIndex === index ? ' is-active' : ''}`}
              key={module.number}
              aria-label={`Module: ${module.title}`}
            >
              <div className="module-card-heading">
                <ModuleIcon index={index} />
                <h3>{module.title}</h3>
              </div>
              <p>{module.description}</p>
            </article>
          ))}
          </div>
          <button
            className="modules-carousel-arrow modules-carousel-arrow--next"
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            disabled={activeIndex === modules.length - 1}
            aria-label="Next module"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
        </div>
        <div className="modules-carousel-markers" role="group" aria-label="Choose a module">
          {modules.map((module, index) => (
            <button
              className={`modules-carousel-marker${activeIndex === index ? ' is-active' : ''}`}
              type="button"
              key={module.number}
              onClick={() => goToIndex(index)}
              aria-label={`Show ${module.title}`}
              aria-current={activeIndex === index ? 'true' : undefined}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ModulesSection

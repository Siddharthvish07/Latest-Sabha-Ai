import { useEffect, useRef, useState } from 'react'
import SectionHeading from '../components/SectionHeading.jsx'
import { advantages } from '../data/siteContent.js'
import centralizedImage from '../assets/why-centralized.jpg'
import dataDrivenImage from '../assets/why-data-driven.jpg'
import visibilityImage from '../assets/why-visibility.jpg'
import configurationImage from '../assets/why-configuration.jpg'
import performanceImage from '../assets/why-performance.jpg'
import transparencyImage from '../assets/why-transparency.jpg'
import accessImage from '../assets/why-access.jpg'

const advantageImages = [
  { src: centralizedImage, alt: 'Traffic operators monitoring multiple live road camera feeds on a wall display' },
  { src: dataDrivenImage, alt: 'An analyst reviewing charts and data on a large computer display' },
  { src: visibilityImage, alt: 'A roadside surveillance camera overlooking moving city traffic' },
  { src: configurationImage, alt: 'Traffic signal at a city junction' },
  { src: performanceImage, alt: 'Elevated view of traffic moving through a multi-road junction' },
  { src: transparencyImage, alt: 'Operations staff member reviewing multiple monitoring screens' },
  { src: accessImage, alt: 'Traffic police officer coordinating vehicles on an urban street' },
]

const slideColors = [
  { fill: '#eaf1ff', border: '#7191e5' },
  { fill: '#e6f5f1', border: '#56a99a' },
  { fill: '#f0ebfa', border: '#987bc8' },
  { fill: '#fbf2df', border: '#d4a04e' },
  { fill: '#fcebea', border: '#d6847b' },
  { fill: '#e6f2f8', border: '#5d9dbe' },
  { fill: '#eaf3e8', border: '#78a36f' },
]

function WhyChooseSection() {
  const sectionRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const activeItem = advantages[activeIndex]

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    let frameId = 0
    const updateFromScroll = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(() => {
        frameId = 0
        const viewportHeight = window.innerHeight
        const stickyHeight = Math.max(320, viewportHeight - 76)
        const scrollDistance = Math.max(1, section.offsetHeight - stickyHeight)
        const progress = Math.min(1, Math.max(0, (76 - section.getBoundingClientRect().top) / scrollDistance))
        const nextIndex = Math.round(progress * (advantages.length - 1))
        setActiveIndex((currentIndex) => currentIndex === nextIndex ? currentIndex : nextIndex)
      })
    }

    updateFromScroll()
    window.addEventListener('scroll', updateFromScroll, { passive: true })
    window.addEventListener('resize', updateFromScroll)
    return () => {
      window.removeEventListener('scroll', updateFromScroll)
      window.removeEventListener('resize', updateFromScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  return (
    <section ref={sectionRef} className="why-section" id="why-atcs">
      <div className="why-scroll-stage" style={{ height: `${advantages.length * 100}svh` }}>
        <div className="container why-sticky-content">
          <SectionHeading title="Why Choose ATCS?" />
          <div className="why-showcase" aria-label="Reasons to choose ATCS">
            <article
              className="why-showcase-card"
              style={{ '--why-fill': slideColors[activeIndex].fill, '--why-border': slideColors[activeIndex].border }}
            >
              <div
                className="why-showcase-photo"
                style={{ '--photo-offset': `${-activeIndex * 100 / advantages.length}%` }}
              >
                <div className="why-photo-slider" aria-hidden="true">
                  {advantages.map((item, index) => {
                    const isActive = index === activeIndex
                    return (
                      <div
                        className="why-photo-slide"
                        key={item.number}
                        aria-hidden={!isActive}
                      >
                        <img src={advantageImages[index].src} alt={isActive ? advantageImages[index].alt : ''} />
                      </div>
                    )
                  })}
                </div>
              </div>
              <div className="why-showcase-copy" aria-live="polite" aria-atomic="true">
                <span className="why-showcase-eyebrow">WHY ATCS</span>
                <h3 key={`title-${activeIndex}`}>{activeItem.title}</h3>
                <p key={`description-${activeIndex}`}>{activeItem.description}</p>
                <div className="why-showcase-footer">
                  <span className="why-showcase-hint">Scroll to explore</span>
                </div>
                <div className="why-showcase-progress" aria-hidden="true">
                  <span style={{ width: `${((activeIndex + 1) / advantages.length) * 100}%` }} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyChooseSection

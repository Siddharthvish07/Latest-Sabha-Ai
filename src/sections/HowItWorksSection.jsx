import { useEffect, useRef, useState } from 'react'
import { processSteps } from '../data/siteContent.js'

const stepIcons = [
  <><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></>,
  <><path d="M4 15h16l-1.6-5a2 2 0 0 0-1.9-1.4h-8A2 2 0 0 0 6.6 10z" /><path d="M6 15v3m12-3v3M7 11h.01M17 11h.01M9 8l1-2h4l1 2" /></>,
  <><path d="M4 19V5m0 14h16" /><path d="M8 15v-4m5 4V7m5 8V9" /><circle cx="8" cy="9" r="1" /><circle cx="18" cy="6" r="1" /></>,
  <><rect x="8" y="3" width="8" height="18" rx="4" /><circle cx="12" cy="7" r="1.5" /><circle cx="12" cy="12" r="1.5" /><path d="M11 17h2M12 21v2m-4 0h8" /></>,
  <><path d="M4 19V5m0 14h16" /><path d="m7 15 4-4 3 2 5-6" /><path d="M16 7h3v3" /></>,
]

function StepIcon({ index }) {
  return (
    <div className="step-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {stepIcons[index]}
      </svg>
    </div>
  )
}

function HowItWorksSection() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    let frame = 0

    const updateProgress = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const section = sectionRef.current
        const stage = stageRef.current
        if (!section || !stage || window.innerWidth <= 900) return

        const sectionTop = section.getBoundingClientRect().top
        const scrollDistance = section.offsetHeight - stage.offsetHeight
        const progress = scrollDistance > 0
          ? Math.min(1, Math.max(0, -sectionTop / scrollDistance))
          : 0
        setScrollProgress(progress)
      })
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  const totalProgress = scrollProgress * (processSteps.length - 1)
  const segmentIndex = Math.min(processSteps.length - 2, Math.floor(totalProgress))
  const segmentProgress = Math.min(1, Math.max(0, totalProgress - segmentIndex))
  const activeStep = Math.min(
    processSteps.length - 1,
    segmentIndex + (segmentProgress >= 0.83 ? 1 : 0),
  )

  return (
    <section className="how-section section-pad" id="how-it-works" ref={sectionRef}>
      <div className="workflow-stage" ref={stageRef}>
        <div className="container">
          <div className="workflow-heading">
            <h2>How Our Adaptive Traffic Control System Works</h2>
            <p>From traffic monitoring and analysis to signal planning and operational management, in five steps.</p>
          </div>
          <div className="steps-grid">
            {processSteps.map((step, index) => (
              <article
                className={`step-card${index <= activeStep ? ' is-lit' : ''}${index < activeStep ? ' is-connected' : ''}${index === segmentIndex && segmentProgress >= 0.5 && index < processSteps.length - 1 ? ' is-arrow-lit' : ''}`}
                style={{ '--line-progress': `${index === segmentIndex ? segmentProgress * 100 : index < segmentIndex ? 100 : 0}%` }}
                key={step.number}
              >
                <StepIcon index={index} />
                <div className="step-top">
                  <span>STEP {step.number}</span>
                  {index < processSteps.length - 1 && (
                    <i aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m9 6 6 6-6 6" />
                      </svg>
                    </i>
                  )}
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorksSection

const steps = [
  {
    number: '01',
    title: 'Detect traffic',
    description:
      'Traffic sensors and supported devices collect information about conditions at an intersection.',
  },
  {
    number: '02',
    title: 'Understand demand',
    description:
      'The system uses available traffic information to help operators understand changing road conditions.',
  },
  {
    number: '03',
    title: 'Choose a response',
    description:
      'Signal strategies are selected according to the system configuration and current traffic needs.',
  },
  {
    number: '04',
    title: 'Manage signal timings',
    description:
      'The configured strategy is applied through compatible traffic signal equipment.',
  },
  {
    number: '05',
    title: 'Monitor conditions',
    description:
      'Operators can review junction conditions and system status from the management platform.',
  },
]

function HowItWorksSection() {
  return (
    <section className="atcs-how" id="how-it-works">
      <div className="atcs-section-heading">
        <p className="atcs-eyebrow">FROM TRAFFIC DATA TO ACTION</p>
        <h2>How the system works</h2>
        <p>
          A clear view of the steps that help traffic teams respond to
          changing conditions.
        </p>
      </div>

      <div className="atcs-steps">
        {steps.map((step) => (
          <article className="atcs-step-card" key={step.number}>
            <span className="atcs-step-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default HowItWorksSection
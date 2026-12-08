import { faqs } from '../data/siteContent.js'
import SectionHeading from '../components/SectionHeading.jsx'

function FAQSection() {
  return (
    <section className="faq-section section-pad" id="faq">
      <div className="container faq-layout">
        <SectionHeading align="center" title="What teams ask before getting started" description="Deployment details depend on your existing signals, field devices, and operating requirements." />
        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}<span aria-hidden="true" /></summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQSection

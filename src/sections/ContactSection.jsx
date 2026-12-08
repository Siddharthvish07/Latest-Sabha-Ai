import { useState } from 'react'
import { siteConfig } from '../data/siteContent.js'

function ContactSection() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const organization = String(formData.get('organization') || '').trim()
    const needs = String(formData.get('needs') || '').trim()
    if (!siteConfig.contactEmail) {
      setMessage('The contact email has not been configured for this site yet.')
      return
    }
    const subject = encodeURIComponent('ATCS demo request')
    const body = encodeURIComponent(`Name: ${name}\nWork email: ${email}\nOrganization: ${organization}\n\nProject needs:\n${needs}`)
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${subject}&body=${body}`
    setMessage('Your email app should open with the request ready to send.')
  }

  return (
    <section className="contact-section section-pad" id="contact">
      <div className="container contact-panel">
        <div className="contact-copy">
          <p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> LET'S TALK TRAFFIC</p>
          <h2>Bring your network into focus.</h2>
          <p>Tell us about the intersections, corridors, and operating challenges you are planning for. We’ll help you explore the right next step.</p>
          <div className="contact-note"><span className="contact-note-icon">↗</span><span>Request a product walkthrough<br /><strong>Learn about ATCS features</strong></span></div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
          <label>Work email<input name="email" type="email" autoComplete="email" required placeholder="you@organization.gov" /></label>
          <label>Organization<input name="organization" autoComplete="organization" required placeholder="City, agency, or company" /></label>
          <label>What would you like to discuss?<textarea name="needs" rows="3" placeholder="Tell us about your project or network" /></label>
          <button className="button button-submit" type="submit">Request a conversation <span aria-hidden="true">→</span></button>
          <p className="form-status" role="status">{message}</p>
          <p className="form-fineprint">Submitting opens a draft email in your email app. This site does not send or store form data.</p>
        </form>
      </div>
    </section>
  )
}

export default ContactSection


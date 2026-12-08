import { siteConfig } from '../data/siteContent.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <a className="brand footer-brand" href="#home" aria-label="ATCS home"><span className="brand-mark" aria-hidden="true"><span /></span><span>{siteConfig.brand}</span></a>
          <p>Adaptive traffic control<br />for more responsive city networks.</p>
        </div>
        <nav className="footer-link-group" aria-label="Quick Links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#platform">Features</a>
          <a href="#modules">Platform Modules</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#contact">Contact Us</a>
        </nav>
        <nav className="footer-link-group" aria-label="Platform">
          <h3>Platform</h3>
          <a href="#platform">Dashboard</a>
          <a href="#modules">Junction Management</a>
          <a href="#modules">Traffic Simulation</a>
          <a href="#modules">Police Remote</a>
        </nav>
        <a className="footer-up" href="#home" aria-label="Back to top">↑</a>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} ATCS. All rights reserved.</span><span>Adaptive traffic control platform</span></div>
    </footer>
  )
}

export default Footer

import { useState } from 'react'
import { siteConfig } from '../data/siteContent.js'

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="ATCS home" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true"><span /></span>
        <span>{siteConfig.brand}</span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
      <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#platform" onClick={closeMenu}>Features</a>
        <a href="#modules" onClick={closeMenu}>Modules</a>
        <a href="#how-it-works" onClick={closeMenu}>How it works</a>
        <a href="#why-atcs" onClick={closeMenu}>Why ATCS</a>
        <a href="#faq" onClick={closeMenu}>FAQs</a>
      </nav>
      <a className="button button-small header-cta" href="#contact">Talk to our team <span aria-hidden="true">↗</span></a>
    </header>
  )
}

export default Header








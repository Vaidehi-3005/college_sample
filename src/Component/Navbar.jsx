import { useState } from 'react'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'Home', page: 'home', section: 'top', href: '/' },
  { label: 'About', page: 'about', href: '/about' },
  { label: 'Gallery', page: 'gallery', href: '/gallery' },
  { label: 'Contact Us', page: 'contact', href: '/contact' },
]

function Navbar({ currentPage = 'home', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')

  const handleLinkClick = (e, link) => {
    setMenuOpen(false)
    if (onNavigate) {
      e.preventDefault()
      onNavigate(link.page, link.section)
    }
  }

  const handleBrandClick = (e) => {
    setMenuOpen(false)
    if (onNavigate) {
      e.preventDefault()
      onNavigate('home', 'top')
    }
  }

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        <a
          href="/"
          className={`${styles.brand} heading-font`}
          aria-label="Your University Home"
          onClick={handleBrandClick}
        >
          <svg
            className={styles.logo}
            width="34"
            height="34"
            viewBox="0 0 36 36"
            fill="none"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="10" fill="url(#uniLogoGrad)" />
            <path
              d="M18 8.5L7.5 13.7L18 18.9L28.5 13.7L18 8.5Z"
              fill="#FFFFFF"
            />
            <path
              d="M11.5 17.1V22.4C11.5 24.4 14.4 26 18 26C21.6 26 24.5 24.4 24.5 22.4V17.1L18 20.3L11.5 17.1Z"
              fill="rgba(255, 255, 255, 0.88)"
            />
            <path
              d="M27.5 14.8V21.5"
              stroke="#FFCA28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="27.5" cy="22.4" r="1.8" fill="#FFCA28" />
            <defs>
              <linearGradient
                id="uniLogoGrad"
                x1="0"
                y1="0"
                x2="36"
                y2="36"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2B60F2" />
                <stop offset="1" stopColor="#1841BA" />
              </linearGradient>
            </defs>
          </svg>
          <span className={styles.brandText}>Your University</span>
        </a>

        <nav
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              (link.label === 'Home' && currentPage === 'home') ||
              (link.label === 'About' && currentPage === 'about') ||
              (link.label === 'Gallery' && currentPage === 'gallery') ||
              (link.label === 'Contact Us' && currentPage === 'contact')
            return (
              <a
                key={link.label}
                href={link.href}
                className={`${styles.link} ${isActive ? styles.linkActive : ''} subheading-font`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link)}
              >
                {link.label}
              </a>
            )
          })}

          <a
            href="#apply"
            className={`${styles.cta} ${styles.ctaMobile} subheading-font`}
            onClick={(e) => {
              setMenuOpen(false)
              if (onNavigate) {
                e.preventDefault()
                onNavigate('home', 'apply')
              }
            }}
          >
            Enquire Now
          </a>
        </nav>

        <div className={styles.actions}>
          <a
            href="#apply"
            className={`${styles.cta} subheading-font`}
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault()
                onNavigate('home', 'apply')
              }
            }}
          >
            Enquire Now
          </a>
          {/* 
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Toggle search"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button> */}

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuToggle}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className={styles.searchBar}>
          <div className={styles.searchInner}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search programs, courses, campus events..."
              className={`${styles.searchInput} subheading-font`}
              autoFocus
            />
            <button
              type="button"
              className={`${styles.searchClose} subheading-font`}
              onClick={() => {
                setQuery('')
                setSearchOpen(false)
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar

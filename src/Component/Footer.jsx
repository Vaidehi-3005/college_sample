import styles from './Footer.module.css'

const QUICK_LINKS = [
  { label: 'Home', page: 'home', section: 'top', href: '/' },
  { label: 'About Us', page: 'about', href: '/about' },
  { label: 'Gallery', page: 'gallery', href: '/gallery' },
  { label: 'FAQ', page: 'contact', href: '/contact' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms & Conditions', href: '#terms' },
]

function Footer({ onNavigate }) {
  const handleNav = (e, page, section) => {
    if (page && onNavigate) {
      e.preventDefault()
      onNavigate(page, section)
    }
  }

  return (
    <footer className={styles.footer} id="contact">
      <div className={styles.inner}>
        <div className={styles.container}>
          {/* Column 1: Brand & Accreditation */}
          <div className={styles.brandCol}>
            <a
              href="/"
              className={`${styles.brand} heading-font`}
              aria-label="Your University Home"
              onClick={(e) => handleNav(e, 'home', 'top')}
            >
              <svg
                className={styles.logo}
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <rect width="36" height="36" rx="10" fill="url(#footerUniLogoGrad)" />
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
                    id="footerUniLogoGrad"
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

            <p className={`${styles.estLine} heading-font`}>
              Est. 1994 • Shaping Future Leaders
            </p>

            <p className={`${styles.tagline} subheading-font`}>
              Empowering the next generation of innovators, thinkers, and
              leaders since 1994. Nurturing creative minds and celebrating
              academic excellence in a vibrant, supportive environment.
            </p>

            <div className={`${styles.accreditation} subheading-font`}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#3b6fd8"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Accredited Educational Institution</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className={styles.linksCol}>
            <h3 className={`${styles.heading} heading-font`}>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#2c4f8f"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9.5" />
                <polygon points="16 8 14 14 8 16 10 10 16 8" />
              </svg>
              <span>Quick Links</span>
            </h3>

            <ul className={styles.linkList}>
              {QUICK_LINKS.map((link) => (
                <li key={link.label} className={styles.linkItem}>
                  <a
                    href={link.href}
                    className={`${styles.link} subheading-font`}
                    onClick={(e) => handleNav(e, link.page, link.section)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Us */}
          <div className={styles.contactCol}>
            <h3 className={`${styles.heading} heading-font`}>
              <a
                href="/contact"
                className={styles.headingLink}
                onClick={(e) => handleNav(e, 'contact')}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#2c4f8f"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <span>Contact Us</span>
              </a>
            </h3>

            <div className={styles.contactBlock}>
              <span className={`${styles.label} heading-font`}>Phone:</span>
              <a
                href="tel:+15550192834"
                className={`${styles.value} ${styles.contactLink} subheading-font`}
              >
                +1 (555) 019-2834 • Mon – Fri, 9 AM – 5 PM
              </a>
            </div>

            <div className={styles.contactBlock}>
              <span className={`${styles.label} heading-font`}>Email:</span>
              <a
                href="mailto:admissions@youruniversity.edu"
                className={`${styles.value} ${styles.contactLink} subheading-font`}
              >
                admissions@youruniversity.edu
              </a>
            </div>

            <div className={styles.contactBlock}>
              <span className={`${styles.label} heading-font`}>Address:</span>
              <p className={`${styles.value} subheading-font`}>
                742 University Ave, Innovation District, NY 10420
              </p>
            </div>

            <a
              href="https://wa.me/15550192834"
              target="_blank"
              rel="noreferrer"
              className={`${styles.whatsappBtn} subheading-font`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#16a34a"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5z" />
                <path d="M9.5 9.5c.3 1.4 1.6 3.2 3.8 4.2l1.2-1.1" />
              </svg>
              <span>Chat on WhatsApp</span>
            </a>

            <div className={styles.socials} aria-label="Social media links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="Instagram"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="Facebook"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 8h2.5V4.5H14c-2.8 0-4.5 1.7-4.5 4.5v2H7v3.5h2.5V20H13v-5.5h3l.5-3.5H13V9.3c0-.8.3-1.3 1-1.3z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="YouTube"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.9C18.2 4.8 12 4.8 12 4.8s-6.2 0-7.8.5a2.6 2.6 0 0 0-1.8 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.6 2.6 0 0 0 1.8 1.9c1.6.5 7.8.5 7.8.5s6.2 0 7.8-.5a2.6 2.6 0 0 0 1.8-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.5 3.2L10 15.2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className={styles.socialBtn}
                aria-label="LinkedIn"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6.5 8.5V19H3V8.5h3.5zM4.75 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM21 19h-3.5v-5.3c0-1.3-.5-2.1-1.6-2.1-.9 0-1.4.6-1.6 1.2-.1.2-.1.5-.1.8V19h-3.5s.1-9.6 0-10.5h3.5V10c.5-.7 1.3-1.8 3.2-1.8 2.3 0 4.1 1.5 4.1 4.7V19z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottomBar}>
          <p className={`${styles.copyright} subheading-font`}>
            © 2027 Your University. All rights reserved.
          </p>

          <div className={styles.legalLinks}>
            <a href="#privacy" className={`${styles.legalLink} subheading-font`}>
              Privacy Policy
            </a>
            <span className={styles.legalDot} aria-hidden="true">•</span>
            <a href="#terms" className={`${styles.legalLink} subheading-font`}>
              Terms &amp; Conditions
            </a>
            <span className={styles.legalDot} aria-hidden="true">•</span>
            <a
              href="#accessibility"
              className={`${styles.legalLink} subheading-font`}
            >
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

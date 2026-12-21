import { useState } from 'react'
import campusMapImg from '../assets/campus-map.jpg'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import styles from './Contact.module.css'

const PROGRAMS = [
  'Computer Science & AI',
  'Business Administration',
  'Design & Creative Arts',
  'Biomedical Sciences',
  'Engineering & Robotics',
  'Psychology & Neuroscience',
  'Environmental Science',
]

const MAP_PINS = [
  { id: 'admissions', number: '1', label: 'Admissions Office', detail: 'Welcome desk & tour check-in', top: '57%', left: '21%' },
  { id: 'plaza', number: '2', label: 'Central Plaza', detail: 'Academic library & courtyard', top: '33%', left: '40%' },
  { id: 'main', number: '', label: 'Your University', detail: 'Central fountain & main quad', top: '50%', left: '50%', isMain: true },
  { id: 'innovation', number: '3', label: 'Innovation Hub', detail: 'AI, robotics & design labs', top: '26%', left: '66%' },
  { id: 'student', number: '4', label: 'Student Center', detail: 'Dining, clubs & study lounges', top: '74%', left: '61%' },
  { id: 'athletics', number: '5', label: 'Athletics Field', detail: 'Outdoor track & sports complex', top: '45%', left: '89%' },
]

function Contact({ currentPage, onNavigate }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    program: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [activePin, setActivePin] = useState('main')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleReset = () => {
    setFormData({ fullName: '', email: '', program: '', message: '' })
    setSubmitted(false)
  }

  const selectedPin = MAP_PINS.find((pin) => pin.id === activePin)

  return (
    <div className={styles.page}>
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className={styles.main}>
        {/* Top Hero Header with Floating Badges */}
        <section className={styles.heroHeader}>
          <div className={`${styles.badges} ${styles.badgesLeft}`}>
            <div className={`${styles.badge} ${styles.badgeHours}`}>
              <span className={styles.iconGold}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>
              </span>
              <span className="subheading-font">Open Mon–Sat · 9 AM – 6 PM</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeTour}`}>
              <span className={styles.iconRed}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>
              </span>
              <span className="subheading-font">Schedule a Guided Tour</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeResponse}`}>
              <span className={styles.iconGreen}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="currentColor" />
                  <path
                    d="M7.5 12.4l3 3 6-6.2"
                    stroke="#ffffff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="subheading-font">Response in 24h</span>
            </div>
          </div>

          <div className={styles.center}>
            <h1 className={`${styles.title} heading-font`}>
              <span className={styles.titleRow}>Let’s Connect &amp;</span>
              <span className={styles.titleRow}>
                <span className={styles.highlight}>Visit Campus</span>
              </span>
            </h1>
            <p className={`${styles.subtitle} subheading-font`}>
              Have questions about programs, admissions, or campus life? Reach
              out to our team or schedule an in-person tour.
            </p>
          </div>

          <div className={`${styles.badges} ${styles.badgesRight}`}>
            <div className={`${styles.badge} ${styles.badgeRatio}`}>
              <span className={styles.iconBlue}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.45.7-2.68 1.85-3.57A11.46 11.46 0 0 0 8 13zm8 0c-2.9 0-8 1.45-8 4.35V19h16v-1.65C24 14.45 18.9 13 16 13z" />
                </svg>
              </span>
              <span className="subheading-font">15:1 Student-Faculty Ratio</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeChat}`}>
              <span className={styles.iconGreen}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5z" />
                </svg>
              </span>
              <span className="subheading-font">WhatsApp Live Chat</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeMap}`}>
              <span className={styles.iconGold}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>
              </span>
              <span className="subheading-font">Main Campus Map</span>
            </div>
          </div>
        </section>

        {/* Main 2-Column Content */}
        <section className={styles.grid}>
          {/* Left Column: Enquiry Form */}
          <article className={`${styles.card} ${styles.formCard}`}>
            <h2 className={`${styles.cardTitle} heading-font`}>Send an Enquiry</h2>
            <p className={`${styles.cardSubtitle} subheading-font`}>
              Fill out the form below and our team will get back to you shortly.
            </p>

            {submitted ? (
              <div className={styles.successBox} role="status">
                <span className={styles.successIcon}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </span>
                <h3 className={`${styles.successTitle} heading-font`}>
                  Enquiry Sent!
                </h3>
                <p className={`${styles.successText} subheading-font`}>
                  Thank you, <strong>{formData.fullName || 'there'}</strong>. Our
                  admissions team will respond to{' '}
                  <strong>{formData.email}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  className={`${styles.submitBtn} subheading-font`}
                  onClick={handleReset}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form className={styles.form} onSubmit={handleSubmit}>
                <div className={styles.field}>
                  <label htmlFor="fullName" className={`${styles.label} heading-font`}>
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`${styles.input} subheading-font`}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email" className={`${styles.label} heading-font`}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`${styles.input} subheading-font`}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="program" className={`${styles.label} heading-font`}>
                    Program of Interest
                  </label>
                  <select
                    id="program"
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                    className={`${styles.input} ${styles.select} subheading-font`}
                  >
                    <option value="">
                      Select program (e.g., Computer Science, Business)
                    </option>
                    {PROGRAMS.map((program) => (
                      <option key={program} value={program}>
                        {program}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.field}>
                  <label htmlFor="message" className={`${styles.label} heading-font`}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    className={`${styles.input} ${styles.textarea} subheading-font`}
                  />
                </div>

                <button
                  type="submit"
                  className={`${styles.submitBtn} subheading-font`}
                >
                  <span>Send Message</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </button>

                <p className={`${styles.securityNote} subheading-font`}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#64748b" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Your data is secure. Response within 24 hours.</span>
                </p>
              </form>
            )}
          </article>

          {/* Right Column: Quick Contact + Campus Map */}
          <div className={styles.rightCol}>
            {/* Yellow Quick Contact Card */}
            <article className={`${styles.card} ${styles.quickCard}`}>
              <div className={styles.quickHeader}>
                <div className={styles.quickTitleWrap}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                  <h2 className={`${styles.quickTitle} heading-font`}>
                    Quick Contact
                  </h2>
                </div>
                <span className={`${styles.activePill} subheading-font`}>
                  <span className={styles.activeDot} aria-hidden="true" />
                  Quick Chat Active
                </span>
              </div>

              <div className={styles.quickGrid}>
                <div className={styles.quickItem}>
                  <span className={styles.quickIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div>
                    <div className={`${styles.quickLabel} heading-font`}>Call Us</div>
                    <a href="tel:+15550192834" className={`${styles.quickValue} heading-font`}>
                      +1 (555) 019-2834
                    </a>
                    <div className={`${styles.quickMeta} subheading-font`}>
                      Mon – Fri, 9 AM – 5 PM
                    </div>
                  </div>
                </div>

                <div className={styles.quickItem}>
                  <span className={styles.quickIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.2A8.5 8.5 0 1 1 21 11.5z" />
                      <path d="M9.5 9.5c.3 1.4 1.6 3.2 3.8 4.2l1.2-1.1" />
                    </svg>
                  </span>
                  <div>
                    <div className={`${styles.quickLabel} heading-font`}>WhatsApp</div>
                    <a
                      href="https://wa.me/15550192835"
                      target="_blank"
                      rel="noreferrer"
                      className={`${styles.quickValue} ${styles.whatsappRow} heading-font`}
                    >
                      <span>+1 (555) 019-2835</span>
                      <span className={styles.onlineDot} aria-label="Online" />
                    </a>
                  </div>
                </div>

                <div className={styles.quickItem}>
                  <span className={styles.quickIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <polyline points="3 7 12 13 21 7" />
                    </svg>
                  </span>
                  <div>
                    <div className={`${styles.quickLabel} heading-font`}>Email</div>
                    <a
                      href="mailto:admissions@youruniversity.edu"
                      className={`${styles.quickValue} heading-font`}
                    >
                      admissions@youruniversity.edu
                    </a>
                    <div className={`${styles.quickMeta} subheading-font`}>
                      General Inquiries
                    </div>
                  </div>
                </div>

                <div className={styles.quickItem}>
                  <span className={styles.quickIcon} aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                  </span>
                  <div>
                    <div className={`${styles.quickLabel} heading-font`}>Address</div>
                    <div className={`${styles.quickValue} heading-font`}>
                      742 University Ave,
                    </div>
                    <div className={`${styles.quickValue} heading-font`}>
                      Innovation District, NY 10420
                    </div>
                  </div>
                </div>
              </div>
            </article>

            {/* Campus Map Card */}
            <article className={`${styles.card} ${styles.mapCard}`} id="map">
              <div className={styles.mapHeader}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                <h2 className={`${styles.mapTitle} heading-font`}>
                  Our Campus Map · Central Location
                </h2>
              </div>

              <div className={styles.mapCanvas}>
                <img
                  src={campusMapImg}
                  alt="Isometric campus map of Your University"
                  className={styles.mapImg}
                />

                {MAP_PINS.map((pin) => {
                  const isActive = activePin === pin.id
                  return (
                    <button
                      key={pin.id}
                      type="button"
                      className={`${styles.pin} ${pin.isMain ? styles.pinMain : ''} ${isActive ? styles.pinActive : ''}`}
                      style={{ top: pin.top, left: pin.left }}
                      onClick={() => setActivePin(pin.id)}
                      aria-label={`${pin.label}: ${pin.detail}`}
                    >
                      <span className={styles.pinDot}>
                        {pin.isMain ? (
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <circle cx="12" cy="12" r="5" />
                          </svg>
                        ) : (
                          pin.number
                        )}
                      </span>
                      <span className={`${styles.pinLabel} subheading-font`}>
                        {pin.label}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className={styles.mapFooter}>
                <div className={styles.mapFooterLeft}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#214fd8" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span className={`${styles.mapAddress} subheading-font`}>
                    {selectedPin ? `${selectedPin.label} · ${selectedPin.detail}` : '742 University Ave'}
                  </span>
                  <a
                    href="https://maps.google.com/?q=742+University+Ave+NY+10420"
                    target="_blank"
                    rel="noreferrer"
                    className={`${styles.directionsLink} subheading-font`}
                  >
                    Get Directions →
                  </a>
                </div>
                <span className={`${styles.mapTag} subheading-font`}>
                  Interactive Map
                </span>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default Contact

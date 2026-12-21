import campusImg from '../assets/campus-life.jpg'
import presidentImg from '../assets/president-portrait.jpg'
import courtyardImg from '../assets/campus-buildings.jpg'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import styles from './About.module.css'

const JOURNEY_MILESTONES = [
  {
    year: '1994',
    text: 'Campus Founded with 800 Students',
  },
  {
    year: '2008',
    text: 'Innovation & Engineering Lab Launched',
  },
  {
    year: '2018',
    text: 'Global Partnerships & Study Abroad Expansion',
  },
  {
    year: '2024',
    text: 'Digital Innovation & Green Campus Initiative',
  },
]

const GLANCE_STATS = [
  {
    value: '140+',
    label: 'Programs & Degrees',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4 5a2 2 0 0 1 2-2h5v16H6a2 2 0 0 0-2 2V5zm16 0a2 2 0 0 0-2-2h-5v16h5a2 2 0 0 1 2 2V5z" />
      </svg>
    ),
  },
  {
    value: '32,000+',
    label: 'Global Alumni',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.45.7-2.68 1.85-3.57A11.46 11.46 0 0 0 8 13zm8 0c-2.9 0-8 1.45-8 4.35V19h16v-1.65C24 14.45 18.9 13 16 13z" />
      </svg>
    ),
  },
  {
    value: '40+',
    label: 'Research Centers',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3" />
        <path d="M7.5 16h9" />
      </svg>
    ),
  },
  {
    value: '96%',
    label: 'Graduate Success Rate',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3L1 8.5l11 5.5 9-4.5V16h2V8.5L12 3zm-6.5 9.2v4.3c0 1.9 2.9 3.5 6.5 3.5s6.5-1.6 6.5-3.5v-4.3L12 15.5l-6.5-3.3z" />
      </svg>
    ),
  },
  {
    value: '80+',
    label: 'Nationalities Represented',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" />
        <path d="M2.5 12h19" />
        <path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19z" />
      </svg>
    ),
  },
]

const ACCREDITATIONS = [
  { label: 'Tier-1 National Research', tone: 'gold', icon: 'star' },
  { label: 'ABET & AACSB Accredited', tone: 'green', icon: 'check' },
  { label: 'Top 50 Innovative College', tone: 'gold', icon: 'star' },
  { label: 'Sustainability Gold Rated', tone: 'green', icon: 'check' },
]

function CheckBadgeIcon() {
  return (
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
  )
}

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
    </svg>
  )
}

function About({ currentPage, onNavigate }) {
  return (
    <div className={styles.page}>
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className={styles.main}>
        {/* Top Heading Area with Floating Badges */}
        <section className={styles.heroHeader}>
          <div className={`${styles.badges} ${styles.badgesLeft}`}>
            <div className={`${styles.badge} ${styles.badgeFounded}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGold}`}>
                <StarIcon />
              </span>
              <span className="subheading-font">Founded 1994</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeAccredited}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGreen}`}>
                <CheckBadgeIcon />
              </span>
              <span className="subheading-font">Fully Accredited</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeRatio}`}>
              <span className={`${styles.badgeIcon} ${styles.iconBlue}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16 11a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.45.7-2.68 1.85-3.57A11.46 11.46 0 0 0 8 13zm8 0c-2.9 0-8 1.45-8 4.35V19h16v-1.65C24 14.45 18.9 13 16 13z" />
                </svg>
              </span>
              <span className="subheading-font">15:1 Student-Faculty</span>
            </div>
          </div>

          <div className={styles.center}>
            <h1 className={`${styles.title} heading-font`}>
              Our Story &amp;{' '}
              <span className={styles.highlight}>Vision</span>
            </h1>
            <p className={`${styles.subtitle} subheading-font`}>
              Empowering minds, driving innovation, and shaping global leaders
              since 1994.
            </p>
          </div>

          <div className={`${styles.badges} ${styles.badgesRight}`}>
            <div className={`${styles.badge} ${styles.badgeInnovator}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGold}`}>
                <StarIcon />
              </span>
              <span className="subheading-font">Top 50 Innovator</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeAlumni}`}>
              <span className={`${styles.badgeIcon} ${styles.iconBlue}`}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 3L1 8.5l11 5.5 9-4.5V16h2V8.5L12 3zm-6.5 9.2v4.3c0 1.9 2.9 3.5 6.5 3.5s6.5-1.6 6.5-3.5v-4.3L12 15.5l-6.5-3.3z" />
                </svg>
              </span>
              <span className="subheading-font">Global Alumni Network</span>
            </div>
          </div>
        </section>

        {/* Main 3-Column Bento Grid */}
        <section className={styles.bento}>
          {/* Left Column */}
          <div className={styles.colLeft}>
            {/* Mission & Purpose Card */}
            <article className={`${styles.card} ${styles.cardMission}`}>
              <div className={styles.missionMedia}>
                <img
                  src={campusImg}
                  alt="Diverse college students walking together across campus"
                  className={styles.missionImg}
                />
                <span className={`${styles.mediaPill} ${styles.mediaPillLeft} heading-font`}>
                  <span className={styles.iconGold}>
                    <StarIcon />
                  </span>
                  MISSION &amp; PURPOSE
                </span>
                <span className={`${styles.mediaPill} ${styles.mediaPillRight} subheading-font`}>
                  30 Years of Excellence
                </span>
              </div>

              <div className={styles.missionBody}>
                <h2 className={`${styles.missionTitle} heading-font`}>
                  Inspiring Thinkers, Building the Future
                </h2>
                <p className={`${styles.missionText} subheading-font`}>
                  Our mission is to foster critical thinking, pioneering
                  research, and diverse community leadership through
                  experiential learning.
                </p>

                <div className={styles.pillarTags}>
                  <span className={`${styles.pillarTag} subheading-font`}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Innovation-First Learning
                  </span>
                  <span className={`${styles.pillarTag} subheading-font`}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Global Community
                  </span>
                  <span className={`${styles.pillarTag} subheading-font`}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Ethical Leadership
                  </span>
                </div>
              </div>
            </article>

            {/* Timeline Journey Card */}
            <article className={`${styles.card} ${styles.cardJourney}`}>
              <h2 className={`${styles.cardTitle} heading-font`}>
                Our Journey: 1994 – Present
              </h2>

              <div className={styles.timeline}>
                {JOURNEY_MILESTONES.map((item) => (
                  <div key={item.year} className={styles.milestone}>
                    <div className={`${styles.milestoneYear} heading-font`}>
                      <span className={styles.milestoneDot} aria-hidden="true" />
                      {item.year}
                    </div>
                    <p className={`${styles.milestoneText} subheading-font`}>
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>

              <a
                href="/about"
                className={`${styles.inlineLink} subheading-font`}
              >
                <span>Explore Our Full History</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>
            </article>
          </div>

          {/* Middle Column */}
          <div className={styles.colMid}>
            {/* Yellow At A Glance Card */}
            <article className={`${styles.card} ${styles.cardGlance}`}>
              <h2 className={`${styles.glanceTitle} heading-font`}>
                At A Glance
              </h2>

              <div className={styles.glanceList}>
                {GLANCE_STATS.map((stat) => (
                  <div key={stat.label} className={styles.glanceItem}>
                    <span className={styles.glanceIcon}>{stat.icon}</span>
                    <div>
                      <div className={`${styles.glanceValue} heading-font`}>
                        {stat.value}
                      </div>
                      <div className={`${styles.glanceLabel} subheading-font`}>
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`${styles.glancePill} subheading-font`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span>Tier-1 Academic Institution</span>
              </div>
            </article>

            {/* Accreditation & Recognition Card */}
            <article className={`${styles.card} ${styles.cardAccreditation}`}>
              <h2 className={`${styles.cardTitle} heading-font`}>
                Accreditation &amp; Recognition
              </h2>

              <div className={styles.accreditationList}>
                {ACCREDITATIONS.map((item) => (
                  <div
                    key={item.label}
                    className={`${styles.accItem} ${
                      item.tone === 'gold'
                        ? styles.accItemGold
                        : styles.accItemGreen
                    } subheading-font`}
                  >
                    <span
                      className={
                        item.tone === 'gold' ? styles.iconGold : styles.iconGreen
                      }
                    >
                      {item.icon === 'star' ? <StarIcon /> : <CheckBadgeIcon />}
                    </span>
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </article>
          </div>

          {/* Right Column */}
          <div className={styles.colRight}>
            {/* From the President Card */}
            <article className={`${styles.card} ${styles.cardPresident}`}>
              <div className={styles.presidentMedia}>
                <img
                  src={presidentImg}
                  alt="Dr. Elena Vance, University President"
                  className={styles.presidentImg}
                />
              </div>

              <div className={styles.presidentBody}>
                <h2 className={`${styles.cardTitle} heading-font`}>
                  From the President
                </h2>
                <blockquote className={`${styles.quote} subheading-font`}>
                  “Education is not just about gaining knowledge—it’s about
                  finding your voice to shape tomorrow.”
                </blockquote>
                <p className={`${styles.quoteAuthor} subheading-font`}>
                  — Dr. Elena Vance
                </p>

                <a
                  href="/about"
                  className={`${styles.inlineLink} subheading-font`}
                >
                  <span>Leadership Team</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </a>
              </div>
            </article>

            {/* Experience Campus Card */}
            <article className={`${styles.card} ${styles.cardExperience}`}>
              <div className={styles.expMedia}>
                <img
                  src={courtyardImg}
                  alt="Sunny university campus buildings and green courtyard"
                  className={styles.expImg}
                />
              </div>

              <div className={styles.expBody}>
                <h2 className={`${styles.cardTitle} heading-font`}>
                  Experience Campus
                </h2>
                <p className={`${styles.expText} subheading-font`}>
                  Join an information session or book a guided student tour.
                </p>
                <a
                  href="#apply"
                  className={`${styles.expBtn} subheading-font`}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault()
                      onNavigate('home', 'apply')
                    }
                  }}
                >
                  <span>Schedule Campus Visit</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                </a>
              </div>
            </article>
          </div>
        </section>
      </main>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default About

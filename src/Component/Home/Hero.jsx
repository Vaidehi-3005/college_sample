import campusImg from '../../assets/campus-life.jpg'
import alumniImg from '../../assets/alumni-avatar.jpg'
import studentAvatar1 from '../../assets/student-avatar-1.jpg'
import studentAvatar3 from '../../assets/student-avatar-3.jpg'
import styles from './Hero.module.css'

const WORLD_MAP_ROWS = [
  '..................................',
  '..######..........####..#####.....',
  '.########..##....######.########..',
  '.########..##...#######.#########.',
  '..######........###############...',
  '...#####........#####.########....',
  '...###..........######..####.##...',
  '.....####......#######...##..#....',
  '.....#####......######...#........',
  '......####......#####........##...',
  '......###........###........#####.',
  '.......##........##.........#####.',
  '.......#......................##..',
]

const MAP_AVATARS = [
  { src: studentAvatar3, alt: 'Student from North America', top: '38%', left: '22%' },
  { src: studentAvatar1, alt: 'Student from Europe', top: '34%', left: '51%' },
  { src: alumniImg, alt: 'Student from Asia', top: '42%', left: '75%' },
]

const UPCOMING_EVENTS = [
  {
    date: 'OCT 14',
    title: 'Global Tech Summit',
    tagClass: styles.tagLavender,
  },
  {
    date: 'OCT 28',
    title: 'Fall Open House',
    tagClass: styles.tagPeach,
  },
  {
    date: 'NOV 09',
    title: 'Arts & Culture Fest',
    tagClass: styles.tagSky,
  },
]

const POPULAR_COURSES = [
  { label: 'Machine Learning', toneClass: styles.toneBlue },
  { label: 'Digital Media', toneClass: styles.toneAmber },
  { label: 'Renewable Energy', toneClass: styles.toneGreen },
  { label: 'Entrepreneurship', toneClass: styles.toneCyan },
  { label: 'Neuroscience', toneClass: styles.tonePurple },
  { label: 'UX/UI Design', toneClass: styles.toneGold },
  { label: 'Creative Writing', toneClass: styles.toneRose },
]

function DottedWorldMap() {
  const dots = []
  WORLD_MAP_ROWS.forEach((row, rowIndex) => {
    for (let colIndex = 0; colIndex < row.length; colIndex += 1) {
      if (row[colIndex] === '#') {
        dots.push(
          <circle
            key={`${rowIndex}-${colIndex}`}
            cx={colIndex * 8 + 6}
            cy={rowIndex * 7.5 + 8}
            r="2.1"
            fill="#ced8e8"
          />
        )
      }
    }
  })

  return (
    <svg
      viewBox="0 0 280 108"
      className={styles.mapSvg}
      role="img"
      aria-label="Global student community map"
    >
      {dots}
    </svg>
  )
}

function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        {/* Top headline area with floating badges */}
        <div className={styles.top}>
          {/* Left Floating Badges */}
          <div className={`${styles.badges} ${styles.badgesLeft}`}>
            <div className={`${styles.badge} ${styles.badgeInnovation}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGold}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>
              </span>
              <span className={`subheading-font ${styles.badgeText}`}>
                Top 1% Innovation
              </span>
            </div>

            <div className={`${styles.badge} ${styles.badgeApps}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGreen}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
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
              <span className={`subheading-font ${styles.badgeText}`}>
                2027 Applications Open
              </span>
            </div>

            <div className={`${styles.badge} ${styles.badgePartners}`}>
              <span className={`${styles.badgeIcon} ${styles.iconSlate}`}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19" />
                  <path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19z" />
                </svg>
              </span>
              <span className={`subheading-font ${styles.badgeText}`}>
                40+ Global Partnerships
              </span>
            </div>
          </div>

          {/* Center Copy & CTAs */}
          <div className={styles.center}>
            {/* Doodle rays top-left of headline */}
            <svg
              className={styles.doodleRays}
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 19L5 12M19 14L17 4M25 22L28 16"
                stroke="#334a85"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Golden sparkle accent right */}
            <svg
              className={styles.doodleSparkle}
              width="44"
              height="44"
              viewBox="0 0 48 48"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M22 6c0 9-3.5 14-14 14 10.5 0 14 5 14 14 0-9 3.5-14 14-14-10.5 0-14-5-14-14z"
                fill="#ffcc33"
              />
              <path
                d="M38 28c0 3.5-1.5 5.5-5.5 5.5 4 0 5.5 2 5.5 5.5 0-3.5 1.5-5.5 5.5-5.5-4 0-5.5-2-5.5-5.5z"
                fill="#ffdc6b"
              />
            </svg>

            <h1 className={`${styles.title} heading-font`}>
              <span className={styles.titleRow}>
                Shaping <span className={styles.highlight}>Futures,</span>
              </span>
              <span className={`${styles.titleRow} ${styles.titleBlue}`}>
                Inspiring Leaders
              </span>
            </h1>

            <p className={`${styles.subtitle} subheading-font`}>
              A vibrant modern campus combining cutting-edge learning, diverse
              community, and endless opportunities.
            </p>

            <div className={styles.ctaGroup}>
              <a
                href="#programs"
                className={`${styles.btn} ${styles.btnPrimary} subheading-font`}
              >
                Explore 140+ Programs
              </a>
              <a
                href="#visit"
                className={`${styles.btn} ${styles.btnSecondary} subheading-font`}
              >
                <span>Schedule Campus Visit</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Floating Badges */}
          <div className={`${styles.badges} ${styles.badgesRight}`}>
            <div className={`${styles.badge} ${styles.badgeRatio}`}>
              <span className={`${styles.badgeIcon} ${styles.iconBlue}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 11a4 4 0 1 0-3.999-4A4 4 0 0 0 16 11zm-8 0a3 3 0 1 0-3-3 3 3 0 0 0 3 3zm0 2c-2.67 0-8 1.34-8 4v2h10v-2c0-1.45.7-2.68 1.85-3.57A11.46 11.46 0 0 0 8 13zm8 0c-2.9 0-8 1.45-8 4.35V19h16v-1.65C24 14.45 18.9 13 16 13z" />
                </svg>
              </span>
              <span className={`subheading-font ${styles.badgeText}`}>
                15:1 Student-Faculty Ratio
              </span>
            </div>

            <div className={`${styles.badge} ${styles.badgeSpotlight}`}>
              <span className={`${styles.badgeIcon} ${styles.iconGold}`}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3L1 8.5l11 5.5 9-4.5V16h2V8.5L12 3zm-6.5 9.2v4.3c0 1.9 2.9 3.5 6.5 3.5s6.5-1.6 6.5-3.5v-4.3L12 15.5l-6.5-3.3z" />
                </svg>
              </span>
              <span className={`subheading-font ${styles.badgeText}`}>
                Course Spotlight
              </span>
            </div>

            <div className={`${styles.badge} ${styles.badgeTour}`}>
              <span className={`${styles.badgeIcon} ${styles.iconSky}`}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17 10.5V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3.5l5 3.5V7l-5 3.5z" />
                </svg>
              </span>
              <span className={`subheading-font ${styles.badgeText}`}>
                Virtual Tour
              </span>
              <span className={`${styles.badgeLive} subheading-font`}>Live</span>
            </div>
          </div>
        </div>

        {/* Bottom Bento Showcase Grid */}
        <div className={styles.bento} id="programs">
          {/* Column 1, Row 1: Campus Life Photo */}
          <article className={`${styles.card} ${styles.cardCampus}`} id="campus-life">
            <img
              src={campusImg}
              alt="Diverse college students walking together on a sunny modern campus"
              className={styles.campusImg}
            />
            <div className={`${styles.campusPill} subheading-font`}>
              <strong>Life on Campus</strong> – Live, Learn &amp; Thrive
            </div>
          </article>

          {/* Column 2, Row 1: 140+ Majors & Degrees */}
          <article className={`${styles.card} ${styles.cardMajors}`}>
            <div className={styles.majorsHeader}>
              <div>
                <div className={`${styles.majorsStat} heading-font`}>140+</div>
                <div className={`${styles.majorsLabel} heading-font`}>
                  Majors &amp; Degrees
                </div>
              </div>
              <a
                href="#programs"
                className={styles.cardArrow}
                aria-label="Explore majors and degrees"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>
            </div>

            <div className={`${styles.tracksLabel} subheading-font`}>
              Popular Tracks:
            </div>

            <div className={styles.majorsChips}>
              <span className={`${styles.trackChip} subheading-font`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" strokeWidth="2.1">
                  <rect x="6" y="6" width="12" height="12" rx="2" />
                  <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
                </svg>
                AI &amp; Tech
              </span>
              <span className={`${styles.trackChip} subheading-font`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="#7c4a03">
                  <path d="M10 4h4a2 2 0 0 1 2 2v1h4a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4V6a2 2 0 0 1 2-2zm0 3h4V6h-4v1z" />
                </svg>
                Business
              </span>
              <span className={`${styles.trackChip} subheading-font`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2">
                  <path d="M12 19l7-7 3 3-7 7-3-3z" />
                  <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                </svg>
                Design
              </span>
              <span className={`${styles.trackChip} subheading-font`}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#0f766e" strokeWidth="2.1">
                  <path d="M6 18h8M3 22h18M14 22a7 7 0 1 0 0-14h-1M9 14h2M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z" />
                </svg>
                BioMed
              </span>
            </div>

            <div className={`${styles.majorsMore} subheading-font`}>
              + Discover More
            </div>
          </article>

          {/* Column 3, Row 1: 96% Graduate Success */}
          <article className={`${styles.card} ${styles.cardSuccess}`}>
            <div className={styles.successHeader}>
              <div>
                <div className={`${styles.successStat} heading-font`}>96%</div>
                <div className={`${styles.successLabel} subheading-font`}>
                  Graduate Success
                </div>
              </div>
              <a
                href="#alumni"
                className={`${styles.cardArrow} ${styles.cardArrowLight}`}
                aria-label="Meet our alumni"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="13 6 19 12 13 18" />
                </svg>
              </a>
            </div>

            <div className={styles.chartWrap} aria-hidden="true">
              <svg viewBox="0 0 220 82" className={styles.chartSvg}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                {/* Vertical subtle grid lines */}
                <line x1="30" y1="68" x2="30" y2="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <line x1="75" y1="68" x2="75" y2="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <line x1="120" y1="68" x2="120" y2="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <line x1="165" y1="68" x2="165" y2="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                <line x1="205" y1="68" x2="205" y2="12" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                {/* Soft area under line */}
                <path
                  d="M28 65 L66 56 L104 42 L134 50 L204 16 L204 72 L28 72 Z"
                  fill="url(#areaGrad)"
                />
                {/* Crisp white upward trend line */}
                <path
                  d="M28 65 L66 56 L104 42 L134 50 L202 17"
                  fill="none"
                  stroke="#e0eeff"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Arrow head */}
                <path
                  d="M192 16 L204 16 L202 28"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <a href="#alumni" className={`${styles.alumniLink} subheading-font`}>
              <img
                src={alumniImg}
                alt="University alumna"
                className={styles.alumniAvatar}
              />
              <span>Meet our Alumni</span>
            </a>
          </article>

          {/* Column 1, Row 2: Upcoming Events */}
          <article className={`${styles.card} ${styles.cardEvents}`} id="events">
            <h2 className={`${styles.cardTitle} heading-font`}>Upcoming Events</h2>
            <ul className={styles.eventsList}>
              {UPCOMING_EVENTS.map((event) => (
                <li key={event.title} className={styles.eventItem}>
                  <div className={styles.eventInfo}>
                    <span className={`${styles.eventDate} heading-font`}>
                      {event.date}
                    </span>
                    <span className={styles.eventDot} aria-hidden="true">
                      •
                    </span>
                    <span className={`${styles.eventName} subheading-font`}>
                      {event.title}
                    </span>
                  </div>
                  <span
                    className={`${styles.eventTag} ${event.tagClass}`}
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </article>

          {/* Column 2, Row 2: Popular Courses */}
          <article className={`${styles.card} ${styles.cardCourses}`}>
            <h2 className={`${styles.cardTitle} heading-font`}>Popular Courses</h2>
            <div className={styles.coursesChips}>
              {POPULAR_COURSES.map((course) => (
                <span
                  key={course.label}
                  className={`${styles.courseChip} ${course.toneClass} subheading-font`}
                >
                  {course.label}
                </span>
              ))}
            </div>
          </article>

          {/* Column 3, Row 2: Global Community */}
          <article className={`${styles.card} ${styles.cardGlobal}`}>
            <h2 className={`${styles.cardTitle} heading-font`}>Global Community</h2>

            <div className={styles.globalMap}>
              <DottedWorldMap />
              {MAP_AVATARS.map((avatar) => (
                <img
                  key={avatar.alt}
                  src={avatar.src}
                  alt={avatar.alt}
                  className={styles.mapAvatar}
                  style={{ top: avatar.top, left: avatar.left }}
                />
              ))}
            </div>

            <div className={styles.globalStats}>
              <div className={`${styles.globalStat} subheading-font`}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19" />
                  <path d="M12 2.5a14.5 14.5 0 0 1 0 19a14.5 14.5 0 0 1 0-19z" />
                </svg>
                <span>90+ Nationalities</span>
              </div>
              <div className={`${styles.globalStat} subheading-font`}>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="#2563eb"
                  aria-hidden="true"
                >
                  <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                </svg>
                <span>Study Abroad Programs</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Hero

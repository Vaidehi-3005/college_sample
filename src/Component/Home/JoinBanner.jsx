import alumniImg from '../../assets/alumni-avatar.jpg'
import studentAvatar1 from '../../assets/student-avatar-1.jpg'
import studentAvatar3 from '../../assets/student-avatar-3.jpg'
import styles from './JoinBanner.module.css'

const STUDENT_AVATARS = [
  { src: alumniImg, alt: 'Student portrait 1' },
  { src: studentAvatar1, alt: 'Student portrait 2' },
  { src: studentAvatar3, alt: 'Student portrait 3' },
]

function JoinBanner() {
  return (
    <section className={styles.section} id="apply">
      <div className={styles.banner}>
        {/* Decorative subtle background circles & dashed curves */}
        <span className={styles.bgCircleLeft} aria-hidden="true" />
        <span className={styles.bgCircleRight} aria-hidden="true" />

        <svg
          className={styles.dashedCurves}
          viewBox="0 0 1180 310"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M40 280 C 120 150, 220 260, 290 120"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
          <path
            d="M900 40 C 970 150, 1060 95, 1135 280"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
            strokeDasharray="6 7"
          />
        </svg>

        {/* Golden sparkle accents */}
        <svg
          className={styles.sparkleLeft}
          width="36"
          height="36"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M22 6c0 7-2.5 10.5-10 10.5 7.5 0 10 3.5 10 10.5 0-7 2.5-10.5 10-10.5-7.5 0-10-3.5-10-10.5z"
            fill="rgba(235, 168, 0, 0.45)"
          />
          <circle cx="9" cy="28" r="2.2" fill="rgba(255,255,255,0.55)" />
        </svg>

        <svg
          className={styles.sparkleRight}
          width="54"
          height="54"
          viewBox="0 0 56 56"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M24 6c0 10-4 15-15 15 11 0 15 5 15 15 0-10 4-15 15-15-11 0-15-5-15-15z"
            fill="#ffe785"
            opacity="0.85"
          />
          <path
            d="M44 34c0 4-1.6 6-6 6 4.4 0 6 2 6 6 0-4 1.6-6 6-6-4.4 0-6-2-6-6z"
            fill="rgba(255,255,255,0.68)"
          />
        </svg>

        {/* Floating Badges (Desktop/Tablet) */}
        <div className={`${styles.floatingBadge} ${styles.badgeIntake}`}>
          <span className={styles.iconGold}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
            </svg>
          </span>
          <span className="subheading-font">Fall 2027 Intake</span>
        </div>

        {/* Curved arrow from Fall 2027 Intake */}
        <svg
          className={styles.arrowTopLeft}
          width="74"
          height="58"
          viewBox="0 0 74 58"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 6 C 14 34, 34 44, 62 44"
            stroke="#c48a00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M54 37 L63 44 L54 51"
            stroke="#c48a00"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div className={`${styles.floatingBadge} ${styles.badgeSecure}`}>
          <span className={styles.iconGreen}>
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
          <span className="subheading-font">100% Secure Application</span>
        </div>

        {/* Curved arrow lower-left */}
        <svg
          className={styles.arrowBottomLeft}
          width="88"
          height="46"
          viewBox="0 0 88 46"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 38 C 28 18, 56 14, 78 24"
            stroke="#c48a00"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M72 15 L80 25 L67 28"
            stroke="#c48a00"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Right Floating Avatar Pill */}
        <div className={`${styles.floatingBadge} ${styles.badgeStudents}`}>
          <span className={styles.avatarStack}>
            {STUDENT_AVATARS.map((avatar) => (
              <img
                key={avatar.alt}
                src={avatar.src}
                alt={avatar.alt}
                className={styles.stackAvatar}
              />
            ))}
          </span>
          <span className="subheading-font">+12k Students</span>
        </div>

        {/* Center Content */}
        <div className={styles.center}>
          <h2 className={`${styles.title} heading-font`}>
            Ready to{' '}
            <span className={styles.titleAccent}>
              Join Us?
              <svg
                className={styles.doodleRays}
                width="34"
                height="34"
                viewBox="0 0 36 36"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M8 14L6 4M15 17L24 8M18 23L30 20M16 28L25 32"
                  stroke="#1f2937"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className={`${styles.subtitle} subheading-font`}>
            Applications for Fall 2027 are now open. Take your first step toward
            an extraordinary future today.
          </p>

          <div className={styles.actions}>
            <a
              href="#admissions"
              className={`${styles.btn} ${styles.btnPrimary} subheading-font`}
            >
              <span>Apply Now</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="13 6 19 12 13 18" />
              </svg>
            </a>

            <a
              href="#visit"
              className={`${styles.btn} ${styles.btnSecondary} subheading-font`}
            >
              <span>Schedule a Campus Tour</span>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="8 7 17 7 17 16" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default JoinBanner

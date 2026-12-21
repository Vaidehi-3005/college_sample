import { useEffect, useMemo, useState } from 'react'
import fallFestImg from '../assets/gallery-fall-fest.jpg'
import roboticsLabImg from '../assets/gallery-robotics-lab.jpg'
import springStudyImg from '../assets/gallery-spring-study.jpg'
import commencementImg from '../assets/gallery-commencement.jpg'
import varsitySoccerImg from '../assets/gallery-varsity-soccer.jpg'
import designStudioImg from '../assets/gallery-design-studio.jpg'
import Navbar from '../Component/Navbar'
import Footer from '../Component/Footer'
import styles from './Gallery.module.css'

const CATEGORIES = [
  'All Media',
  'Campus Life',
  'Sports & Athletics',
  'Fests & Culture',
  'Labs & Innovation',
  'Graduation & Alumni',
  'Videos & Reels',
]

const MEDIA_ITEMS = [
  {
    id: 'fall-fest',
    title: "Fall Fest '26 Aftermovie",
    caption: "02:45 · Fall Fest '26 Aftermovie",
    category: 'Fests & Culture',
    isVideo: true,
    featured: true,
    duration: '02:45',
    dateScore: 202610,
    popularity: 99,
    img: fallFestImg,
    alt: 'Cheering diverse college students at outdoor campus music festival',
    description:
      'Relive the energy of our annual outdoor music and culture celebration featuring live student bands, food trucks, and art installations.',
  },
  {
    id: 'robotics-lab',
    title: 'Labs & Robotics · STEM Hub',
    caption: 'Labs & Robotics · STEM Hub',
    category: 'Labs & Innovation',
    isVideo: false,
    dateScore: 202609,
    popularity: 94,
    img: roboticsLabImg,
    alt: 'Engineering student testing a drone in a bright modern robotics lab',
    description:
      'Hands-on autonomous drone prototyping inside our sunlit glass-walled STEM Innovation Lab.',
  },
  {
    id: 'spring-study',
    title: 'Campus Quad · Spring Study',
    caption: 'Campus Quad · Spring Study',
    category: 'Campus Life',
    isVideo: false,
    dateScore: 202605,
    popularity: 88,
    img: springStudyImg,
    alt: 'Students sitting on sunny green campus quad studying together',
    description:
      'Collaborative study afternoons on the central quad lawn surrounded by historic brick halls.',
  },
  {
    id: 'commencement',
    title: "Commencement · Class of '26",
    caption: "Commencement · Class of '26",
    category: 'Graduation & Alumni',
    isVideo: false,
    dateScore: 202606,
    popularity: 96,
    img: commencementImg,
    alt: 'Diverse graduates in caps and gowns celebrating outdoors',
    description:
      'Celebrating our graduating seniors as they step forward into careers and global leadership.',
  },
  {
    id: 'varsity-soccer',
    title: 'Athletics · Varsity Cup',
    caption: 'Athletics · Varsity Cup',
    category: 'Sports & Athletics',
    isVideo: false,
    dateScore: 202608,
    popularity: 91,
    img: varsitySoccerImg,
    alt: 'College soccer players competing on a sunny athletic field',
    description:
      'Highlights from the thrilling home match under clear skies at our main athletics complex.',
  },
  {
    id: 'design-studio',
    title: 'Day in the Life',
    topBadge: 'Design Studio',
    caption: '01:30 · Day in the Life',
    category: 'Labs & Innovation',
    isVideo: true,
    duration: '01:30',
    dateScore: 202607,
    popularity: 90,
    img: designStudioImg,
    alt: 'Design students collaborating over sketches at a sunlit wooden desk',
    description:
      'Follow our architecture and product design students from morning critiques to studio prototypes.',
  },
]

function PlayIcon() {
  return (
    <span className={styles.playOverlay} aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M8 5.5v13l11-6.5L8 5.5z" />
      </svg>
    </span>
  )
}

function MediaCard({ item, className, onOpen }) {
  return (
    <button
      type="button"
      className={`${styles.mediaCard} ${className || ''}`}
      onClick={() => onOpen(item)}
      aria-label={`Open ${item.title}`}
    >
      <img src={item.img} alt={item.alt} className={styles.mediaImg} />

      {item.featured && (
        <span className={`${styles.topPill} ${styles.featuredPill} heading-font`}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="#f5b301" aria-hidden="true">
            <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
          </svg>
          FEATURED VIDEO
        </span>
      )}

      {item.topBadge && (
        <span className={`${styles.topPill} ${styles.lightTopPill} subheading-font`}>
          {item.topBadge}
        </span>
      )}

      {item.isVideo && <PlayIcon />}

      <span
        className={`${styles.captionPill} ${
          item.isVideo ? styles.captionDark : styles.captionLight
        } subheading-font`}
      >
        {item.isVideo && (
          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7L8 5z" />
          </svg>
        )}
        <span>{item.caption}</span>
      </span>
    </button>
  )
}

function Gallery({ currentPage, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All Media')
  const [sortBy, setSortBy] = useState('latest')
  const [viewMode, setViewMode] = useState('bento')
  const [lightboxItem, setLightboxItem] = useState(null)

  const filteredItems = useMemo(() => {
    const base = MEDIA_ITEMS.filter((item) => {
      if (activeCategory === 'All Media') return true
      if (activeCategory === 'Videos & Reels') return item.isVideo
      return item.category === activeCategory
    })

    const sorted = [...base]
    if (sortBy === 'popular') {
      sorted.sort((a, b) => b.popularity - a.popularity)
    } else if (sortBy === 'oldest') {
      sorted.sort((a, b) => a.dateScore - b.dateScore)
    } else {
      sorted.sort((a, b) => b.dateScore - a.dateScore)
    }
    return sorted
  }, [activeCategory, sortBy])

  const showBentoLayout =
    activeCategory === 'All Media' && sortBy === 'latest' && viewMode === 'bento'

  useEffect(() => {
    if (!lightboxItem) return undefined
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxItem(null)
      } else if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id)
        setLightboxItem(filteredItems[(idx + 1) % filteredItems.length])
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id)
        setLightboxItem(
          filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
        )
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [lightboxItem, filteredItems])

  const byId = Object.fromEntries(MEDIA_ITEMS.map((item) => [item.id, item]))

  const goLightboxStep = (direction) => {
    if (!lightboxItem || filteredItems.length < 2) return
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id)
    const nextIdx = (idx + direction + filteredItems.length) % filteredItems.length
    setLightboxItem(filteredItems[nextIdx])
  }

  return (
    <div className={styles.page}>
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />

      <main className={styles.main}>
        {/* Top Header with Floating Badges */}
        <section className={styles.heroHeader}>
          <div className={`${styles.badges} ${styles.badgesLeft}`}>
            <div className={`${styles.badge} ${styles.badgePhotos}`}>
              <span className={styles.iconGold}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>
              </span>
              <span className="subheading-font">1,200+ Photos</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeVideos}`}>
              <span className={styles.iconDark}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17 10.5V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3.5l5 3.5V7l-5 3.5z" />
                </svg>
              </span>
              <span className="subheading-font">4K Videos &amp; Reels</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeCaptured}`}>
              <span className={styles.iconDark}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </span>
              <span className="subheading-font">Student Captured</span>
            </div>
          </div>

          <div className={styles.center}>
            <h1 className={`${styles.title} heading-font`}>
              Campus Life{' '}
              <span className={styles.highlight}>in Focus</span>
            </h1>
            <p className={`${styles.subtitle} subheading-font`}>
              Explore campus moments, student events, athletic victories, and
              creative milestones captured through our lens.
            </p>
          </div>

          <div className={`${styles.badges} ${styles.badgesRight}`}>
            <div className={`${styles.badge} ${styles.badgeTour}`}>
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
              <span className="subheading-font">360° Virtual Tour</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeHighlights}`}>
              <span className={styles.iconGold}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 7.1-1.01L12 2z" />
                </svg>
              </span>
              <span className="subheading-font">Campus Highlights</span>
            </div>

            <div className={`${styles.badge} ${styles.badgeDaily}`}>
              <span className={styles.iconSlate}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <polyline points="12 7 12 12 15.5 14" />
                </svg>
              </span>
              <span className="subheading-font">Updated Daily</span>
            </div>
          </div>
        </section>

        {/* Filter Bar */}
        <section className={styles.contentWrap}>
          <div className={styles.filterBar}>
            <div className={styles.categoryScroll} role="tablist" aria-label="Filter gallery by category">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.categoryPill} ${
                      isActive ? styles.categoryPillActive : ''
                    } subheading-font`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category === 'All Media' && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <circle cx="8.5" cy="10.5" r="1.5" />
                        <polyline points="21 16 16 11 5 19" />
                      </svg>
                    )}
                    <span>{category}</span>
                  </button>
                )
              })}
            </div>

            <div className={styles.controls}>
              <label className={styles.sortWrap}>
                <span className={styles.srOnly}>Sort media</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className={`${styles.sortSelect} subheading-font`}
                >
                  <option value="latest">Filter: Latest</option>
                  <option value="popular">Filter: Popular</option>
                  <option value="oldest">Filter: Oldest</option>
                </select>
              </label>

              <div className={styles.viewToggle} role="group" aria-label="Layout toggle">
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${
                    viewMode === 'bento' ? styles.toggleBtnActive : ''
                  }`}
                  onClick={() => setViewMode('bento')}
                  aria-label="Bento layout"
                  aria-pressed={viewMode === 'bento'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="3" y="3" width="8" height="8" rx="1.5" />
                    <rect x="13" y="3" width="8" height="8" rx="1.5" />
                    <rect x="3" y="13" width="8" height="8" rx="1.5" />
                    <rect x="13" y="13" width="8" height="8" rx="1.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.toggleBtn} ${
                    viewMode === 'grid' ? styles.toggleBtnActive : ''
                  }`}
                  onClick={() => setViewMode('grid')}
                  aria-label="Uniform grid layout"
                  aria-pressed={viewMode === 'grid'}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="7" rx="1.5" />
                    <rect x="3" y="12.5" width="8" height="8.5" rx="1.5" />
                    <rect x="13" y="12.5" width="8" height="8.5" rx="1.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Bento Showcase Layout (Default All Media view) */}
          {showBentoLayout ? (
            <div className={styles.bento}>
              {/* Left Column */}
              <div className={styles.colLeft}>
                <MediaCard
                  item={byId['fall-fest']}
                  className={styles.cardFeatured}
                  onOpen={setLightboxItem}
                />
                <div className={styles.leftBottomRow}>
                  <MediaCard
                    item={byId['spring-study']}
                    className={styles.cardSmall}
                    onOpen={setLightboxItem}
                  />
                  <MediaCard
                    item={byId.commencement}
                    className={styles.cardSmall}
                    onOpen={setLightboxItem}
                  />
                </div>
              </div>

              {/* Middle Column */}
              <div className={styles.colMid}>
                <article className={styles.promoCard}>
                  <div className={styles.promoContent}>
                    <h2 className={`${styles.promoTitle} heading-font`}>
                      Life on Campus
                    </h2>
                    <p className={`${styles.promoText} subheading-font`}>
                      1,200+ Student Stories · 24 Campus Clubs · 18 Varsity
                      Teams
                    </p>
                    <p className={`${styles.promoTag} subheading-font`}>
                      Tag #CampusMoments to get featured
                    </p>
                  </div>

                  <a
                    href="/contact"
                    className={`${styles.promoLink} heading-font`}
                    onClick={(e) => {
                      if (onNavigate) {
                        e.preventDefault()
                        onNavigate('contact')
                      }
                    }}
                  >
                    <span>Submit Your Photos</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="13 6 19 12 13 18" />
                    </svg>
                  </a>

                  <svg
                    className={styles.promoBgIcon}
                    width="96"
                    height="96"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4.2" />
                    <circle cx="17.5" cy="6.5" r="1" fill="rgba(255,255,255,0.55)" stroke="none" />
                  </svg>
                </article>

                <MediaCard
                  item={byId['varsity-soccer']}
                  className={styles.cardSoccer}
                  onOpen={setLightboxItem}
                />
              </div>

              {/* Right Column */}
              <div className={styles.colRight}>
                <MediaCard
                  item={byId['robotics-lab']}
                  className={styles.cardLab}
                  onOpen={setLightboxItem}
                />
                <MediaCard
                  item={byId['design-studio']}
                  className={styles.cardStudio}
                  onOpen={setLightboxItem}
                />
              </div>
            </div>
          ) : (
            /* Filtered / Uniform Grid Layout */
            <div className={styles.uniformGrid}>
              {filteredItems.map((item) => (
                <MediaCard
                  key={item.id}
                  item={item}
                  className={styles.cardUniform}
                  onOpen={setLightboxItem}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className={styles.lightboxBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className={styles.lightboxDialog}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className={styles.lightboxClose}
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
            >
              ×
            </button>

            <div className={styles.lightboxMedia}>
              <img
                src={lightboxItem.img}
                alt={lightboxItem.alt}
                className={styles.lightboxImg}
              />
              {lightboxItem.isVideo && (
                <span className={styles.lightboxVideoTag} aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7L8 5z" />
                  </svg>
                  Video Preview · {lightboxItem.duration}
                </span>
              )}
            </div>

            <div className={styles.lightboxInfo}>
              <div>
                <span className={`${styles.lightboxCategory} subheading-font`}>
                  {lightboxItem.category}
                </span>
                <h3 className={`${styles.lightboxTitle} heading-font`}>
                  {lightboxItem.title}
                </h3>
                <p className={`${styles.lightboxDesc} subheading-font`}>
                  {lightboxItem.description}
                </p>
              </div>

              {filteredItems.length > 1 && (
                <div className={styles.lightboxNav}>
                  <button
                    type="button"
                    className={styles.navArrowBtn}
                    onClick={() => goLightboxStep(-1)}
                    aria-label="Previous media"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    className={styles.navArrowBtn}
                    onClick={() => goLightboxStep(1)}
                    aria-label="Next media"
                  >
                    Next →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default Gallery

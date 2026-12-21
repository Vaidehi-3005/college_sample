import { useEffect, useState } from 'react'
import Home from './Pages/Home'
import About from './Pages/About'
import Gallery from './Pages/Gallery'
import Contact from './Pages/Contact'

function getPageFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  if (path === '/about' || window.location.hash.startsWith('#/about')) {
    return 'about'
  }
  if (path === '/gallery' || window.location.hash.startsWith('#/gallery')) {
    return 'gallery'
  }
  if (path === '/contact' || window.location.hash.startsWith('#/contact')) {
    return 'contact'
  }
  return 'home'
}

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromLocation)

  useEffect(() => {
    const handleRouteChange = () => {
      setCurrentPage(getPageFromLocation())
    }
    window.addEventListener('popstate', handleRouteChange)
    window.addEventListener('hashchange', handleRouteChange)
    return () => {
      window.removeEventListener('popstate', handleRouteChange)
      window.removeEventListener('hashchange', handleRouteChange)
    }
  }, [])

  const handleNavigate = (page, sectionId) => {
    if (page === 'current' && sectionId) {
      const el = document.getElementById(sectionId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }
      return
    }

    const routeMap = {
      home: '/',
      about: '/about',
      gallery: '/gallery',
      contact: '/contact',
    }
    const nextPath = routeMap[page] || '/'
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setCurrentPage(page)

    if (page !== 'home' || !sectionId || sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 40)
    })
  }

  if (currentPage === 'about') {
    return <About currentPage={currentPage} onNavigate={handleNavigate} />
  }

  if (currentPage === 'gallery') {
    return <Gallery currentPage={currentPage} onNavigate={handleNavigate} />
  }

  if (currentPage === 'contact') {
    return <Contact currentPage={currentPage} onNavigate={handleNavigate} />
  }

  return <Home currentPage={currentPage} onNavigate={handleNavigate} />
}

export default App

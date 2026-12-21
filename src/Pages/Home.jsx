import Navbar from '../Component/Navbar'
import Hero from '../Component/Home/Hero'
import JoinBanner from '../Component/Home/JoinBanner'
import Footer from '../Component/Footer'

function Home({ currentPage, onNavigate }) {
  return (
    <div className="home-page">
      <Navbar currentPage={currentPage} onNavigate={onNavigate} />
      <main>
        <Hero />
        <JoinBanner />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  )
}

export default Home

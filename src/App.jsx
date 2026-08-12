import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import TechStack from './components/TechStack'
import Certificates from './components/Certificates'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink antialiased">
      <Navbar />
      <Hero />
      <Projects />
      <Experience />
      <TechStack />
      <About />
      <Certificates />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

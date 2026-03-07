import './App.css'
import AnimatedBackground from './components/AnimatedBackground'
import Navigation from './components/Navigation'
import SectionDivider from './components/SectionDivider'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'

function App() {
  return (
    <div
      className="app"
      style={{
        minHeight: '100vh',
        width: '100%',
        background: '#0f0f1a',
        color: '#ffffff',
        padding: '0',
        fontFamily: 'system-ui, sans-serif',
        position: 'relative',
        zIndex: 1
      }}
    >
      <AnimatedBackground />
      <Navigation />

      <main style={{ paddingTop: '100px', position: 'relative', zIndex: 10, minHeight: '100vh' }}>
        <HeroSection />

        <SectionDivider />

        <AboutSection />

        <SectionDivider />

        <SkillsSection />

        <SectionDivider />

        <ProjectsSection />

        <SectionDivider />

        <ContactSection />
      </main>

      <footer
        className="footer-animated"
        style={{
          textAlign: 'center',
          padding: '3rem 2rem',
          marginTop: '4rem',
          color: '#a1a1aa',
          borderTop: '1px solid rgba(99, 102, 241, 0.2)'
        }}
      >
        <p>&copy; 2026 Portafolio. Hecho con ❤️ y muchas animaciones</p>
      </footer>
    </div>
  )
}

export default App

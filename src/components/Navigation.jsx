import { useState, useEffect } from 'react'
import './Navigation.css'

const Navigation = () => {
  const [activeSection, setActiveSection] = useState('inicio')

  useEffect(() => {
    const sections = [
      { id: 'hero', name: 'inicio' },
      { id: 'sobre-mí', name: 'sobre-mí' },
      { id: 'habilidades', name: 'habilidades' },
      { id: 'proyectos', name: 'proyectos' },
      { id: 'contacto', name: 'contacto' }
    ]

    // Usar Intersection Observer para detectar la sección visible
    const observers = []
    
    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (element) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && entry.intersectionRatio > 0.3) {
                setActiveSection(section.name)
              }
            })
          },
          {
            threshold: [0, 0.3, 0.5, 0.7, 1],
            rootMargin: '-100px 0px -50% 0px'
          }
        )
        
        observer.observe(element)
        observers.push(observer)
      }
    })

    // Fallback: detectar por scroll también
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2
      
      let currentSection = 'inicio'
      
      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionElement = document.getElementById(sections[i].id)
        if (sectionElement) {
          const sectionTop = sectionElement.offsetTop
          if (scrollPosition >= sectionTop) {
            currentSection = sections[i].name
            break
          }
        }
      }
      
      setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll() // Verificar al cargar

    return () => {
      observers.forEach(observer => observer.disconnect())
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navItems = [
    { name: 'Inicio', href: '#hero', id: 'inicio' },
    { name: 'Sobre Mí', href: '#sobre-mí', id: 'sobre-mí' },
    { name: 'Habilidades', href: '#habilidades', id: 'habilidades' },
    { name: 'Proyectos', href: '#proyectos', id: 'proyectos' },
    { name: 'Contacto', href: '#contacto', id: 'contacto' }
  ]

  const scrollToSection = (href) => {
    const element = document.querySelector(href)
    if (element) {
      // Scroll suave con offset para la navegación
      const offset = 100
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="nav-animated" style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      padding: '1.5rem 0',
      background: 'rgba(15, 15, 26, 0.95)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid rgba(99, 102, 241, 0.2)',
      zIndex: 1000
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="logo-animated" style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Portafolio
        </div>
        <div className="nav-links-animated" style={{ 
          display: 'flex', 
          gap: '2rem', 
          alignItems: 'center',
          minHeight: '40px',
          justifyContent: 'flex-end'
        }}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link-item ${activeSection === item.id ? 'active' : 'hidden'}`}
              onClick={(e) => {
                e.preventDefault()
                scrollToSection(item.href)
              }}
              style={{
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 500,
                transition: 'all 0.4s ease',
                padding: '0.5rem 1.5rem',
                borderRadius: '8px',
                background: activeSection === item.id ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
                border: activeSection === item.id ? '1px solid rgba(99, 102, 241, 0.5)' : '1px solid transparent',
                whiteSpace: 'nowrap',
                display: 'inline-block'
              }}
              onMouseEnter={(e) => {
                if (activeSection === item.id) {
                  e.target.style.background = 'rgba(99, 102, 241, 0.3)'
                  e.target.style.transform = 'scale(1.05)'
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection === item.id) {
                  e.target.style.background = 'rgba(99, 102, 241, 0.2)'
                  e.target.style.transform = 'scale(1)'
                }
              }}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navigation

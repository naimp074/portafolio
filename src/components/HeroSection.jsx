import SectionTransition from './SectionTransition'

function HeroSection() {
  return (
    <SectionTransition id="hero" className="hero-section">
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        <div style={{ maxWidth: '900px' }}>
          <div className="badge-animated" style={{
            display: 'inline-block',
            padding: '0.5rem 1.5rem',
            background: 'rgba(99, 102, 241, 0.1)',
            border: '1px solid rgba(99, 102, 241, 0.3)',
            borderRadius: '50px',
            marginBottom: '2rem',
            fontSize: '0.9rem',
            color: '#ffffff'
          }}>
            <span className="waving-hand">👋</span> Hola, soy Naim Federico Paz
          </div>

          <h1 className="title-animated" style={{
            fontSize: 'clamp(3rem, 8vw, 6rem)',
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: '2rem',
            color: '#ffffff'
          }}>
            <div className="title-line-1">Desarrollador</div>
            <div className="title-line-2" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Full Stack
            </div>
          </h1>

          <p className="description-animated" style={{
            fontSize: '1.25rem',
            color: '#cbd5e1',
            marginBottom: '3rem',
            lineHeight: 1.8
          }}>
            Creo experiencias digitales increíbles con código limpio y diseño moderno.
            <br />
            Transformo ideas en realidad.
          </p>

          <div className="buttons-animated" style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#proyectos"
              className="btn-primary-animated"
              style={{
                padding: '1rem 2.5rem',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '50px',
                fontWeight: 600,
                display: 'inline-block',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)'
                e.target.style.boxShadow = '0 10px 30px rgba(99, 102, 241, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)'
                e.target.style.boxShadow = 'none'
              }}
            >
              Ver Proyectos
            </a>
            <a
              href="#contacto"
              className="btn-secondary-animated"
              style={{
                padding: '1rem 2.5rem',
                background: 'transparent',
                color: 'white',
                textDecoration: 'none',
                borderRadius: '50px',
                border: '2px solid #8b5cf6',
                fontWeight: 600,
                display: 'inline-block',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = 'scale(1.05)'
                e.target.style.boxShadow = '0 10px 30px rgba(139, 92, 246, 0.4)'
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = 'scale(1)'
                e.target.style.boxShadow = 'none'
              }}
            >
              Contactar
            </a>
          </div>
        </div>
      </div>
    </SectionTransition>
  )
}

export default HeroSection

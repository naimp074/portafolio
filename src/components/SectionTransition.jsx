import { useRef, useEffect, useState } from 'react'

const SectionTransition = ({ children, id, className = '' }) => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(id === 'hero')

  useEffect(() => {
    if (id === 'hero') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '-50px'
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [id])

  return (
    <section
      id={id}
      ref={ref}
      className={`section-transition ${className}`}
      style={{
        position: 'relative',
        minHeight: id === 'hero' ? '100vh' : 'auto',
        padding: id === 'hero' ? '2rem' : '8rem 2rem',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        opacity: 1,
        transform: 'translateY(0)',
        transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
        visibility: 'visible'
      }}
    >
      {children}
    </section>
  )
}

export default SectionTransition

import { useEffect, useRef, useState } from 'react'

const SectionDivider = () => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  const [animationKey, setAnimationKey] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
          }
        })
      },
      {
        threshold: 0.1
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
  }, [])

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setAnimationKey(prev => prev + 1)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [isVisible])

  return (
    <div
      ref={ref}
      style={{
        width: '100%',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.5), transparent)',
        margin: '4rem 0',
        position: 'relative',
        overflow: 'hidden',
        opacity: isVisible ? 1 : 0.3,
        transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
        transition: 'opacity 1s ease-out, transform 1s ease-out',
        transformOrigin: 'center'
      }}
    >
      <div
        key={animationKey}
        style={{
          position: 'absolute',
          top: 0,
          left: '-100%',
          width: '100%',
          height: '100%',
          background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 1), transparent)',
          boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)',
          animation: 'slideAcross 3s linear infinite',
          animationDelay: '2s'
        }}
      />
      <style>{`
        @keyframes slideAcross {
          0% { left: -100%; }
          100% { left: 200%; }
        }
      `}</style>
    </div>
  )
}

export default SectionDivider

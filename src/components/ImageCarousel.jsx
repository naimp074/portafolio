import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function ImageCarousel({ images, title, delay }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <motion.div
      style={{
        position: 'relative',
        width: '100%',
        height: '200px',
        marginBottom: '1.5rem',
        borderRadius: '15px',
        overflow: 'hidden',
        border: '1px solid rgba(99, 102, 241, 0.2)'
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} - Imagen ${currentIndex + 1}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            position: 'absolute',
            top: 0,
            left: 0
          }}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>

      {images.length > 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            gap: '0.5rem',
            zIndex: 10
          }}
        >
          {images.map((_, idx) => (
            <div
              key={idx}
              style={{
                width: currentIndex === idx ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                background: currentIndex === idx
                  ? 'rgba(99, 102, 241, 0.9)'
                  : 'rgba(255, 255, 255, 0.5)',
                transition: 'all 0.3s ease',
                cursor: 'pointer'
              }}
              onClick={() => setCurrentIndex(idx)}
              onKeyDown={(e) => e.key === 'Enter' && setCurrentIndex(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Ver imagen ${idx + 1}`}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}

export default ImageCarousel

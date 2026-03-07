import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowDown } from 'react-icons/fa'
import { useEffect, useState } from 'react'

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  }

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com', color: '#333' },
    { icon: FaLinkedin, href: 'https://linkedin.com', color: '#0077b5' },
    { icon: FaEnvelope, href: 'mailto:tu@email.com', color: '#ea4335' }
  ]

  return (
    <section id="hero" className="hero">
      <div className="hero-background">
        <motion.div
          className="gradient-orb orb-1"
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
            scale: [1, 1.2, 1],
          }}
          transition={{
            x: { type: 'spring', stiffness: 50, damping: 15 },
            y: { type: 'spring', stiffness: 50, damping: 15 },
            scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
          }}
        />
        <motion.div
          className="gradient-orb orb-2"
          animate={{
            x: -mousePosition.x * 0.5,
            y: -mousePosition.y * 0.5,
            scale: [1, 1.3, 1],
          }}
          transition={{
            x: { type: 'spring', stiffness: 30, damping: 20 },
            y: { type: 'spring', stiffness: 30, damping: 20 },
            scale: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
          }}
        />
      </div>

      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="visible"
        animate="visible"
        style={{ opacity: 1 }}
      >
        <motion.div
          className="hero-badge"
          variants={itemVariants}
          whileHover={{ scale: 1.1, rotate: 5 }}
        >
          <span>👋 Hola, soy</span>
        </motion.div>

        <motion.h1
          className="hero-title"
          variants={itemVariants}
        >
          <motion.span
            className="title-line"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Desarrollador
          </motion.span>
          <motion.span
            className="title-line highlight"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            Full Stack
          </motion.span>
        </motion.h1>

        <motion.p
          className="hero-description"
          variants={itemVariants}
        >
          Creo experiencias digitales increíbles con código limpio y diseño moderno.
          <br />
          Transformo ideas en realidad.
        </motion.p>

        <motion.div
          className="hero-buttons"
          variants={itemVariants}
        >
          <motion.a
            href="#projects"
            className="btn btn-primary"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(99, 102, 241, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Ver Proyectos
          </motion.a>
          <motion.a
            href="#contact"
            className="btn btn-secondary"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 10px 30px rgba(139, 92, 246, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Contactar
          </motion.a>
        </motion.div>

        <motion.div
          className="hero-social"
          variants={itemVariants}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              whileHover={{ 
                scale: 1.2,
                rotate: 360,
                y: -5
              }}
              whileTap={{ scale: 0.9 }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <social.icon />
            </motion.a>
          ))}
        </motion.div>

        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <FaArrowDown />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

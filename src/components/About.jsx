import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { FaCode, FaRocket, FaHeart } from 'react-icons/fa'

const About = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  const features = [
    {
      icon: FaCode,
      title: 'Código Limpio',
      description: 'Escribo código mantenible y escalable siguiendo las mejores prácticas'
    },
    {
      icon: FaRocket,
      title: 'Rendimiento',
      description: 'Optimizo cada proyecto para máxima velocidad y experiencia de usuario'
    },
    {
      icon: FaHeart,
      title: 'Pasión',
      description: 'Amo lo que hago y siempre busco aprender y mejorar constantemente'
    }
  ]

  return (
    <section id="about" className="about" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header" variants={itemVariants}>
          <motion.span
            className="section-number"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            01
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: 0.3 }}
          >
            Sobre Mí
          </motion.h2>
        </motion.div>

        <div className="about-content">
          <motion.div
            className="about-text"
            variants={itemVariants}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.4 }}
            >
              Soy un desarrollador apasionado por crear soluciones digitales innovadoras.
              Con experiencia en tecnologías modernas, me especializo en construir
              aplicaciones web que no solo funcionan perfectamente, sino que también
              ofrecen experiencias de usuario excepcionales.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              Mi enfoque combina creatividad, atención al detalle y las últimas
              tecnologías para entregar proyectos que superan las expectativas.
              Siempre estoy aprendiendo nuevas herramientas y técnicas para mantenerme
              al día con las tendencias del desarrollo web.
            </motion.p>
          </motion.div>

          <motion.div
            className="about-features"
            variants={containerVariants}
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  y: -10,
                  boxShadow: '0 20px 40px rgba(99, 102, 241, 0.2)'
                }}
                initial={{ opacity: 0, rotateY: -90 }}
                animate={isInView ? { opacity: 1, rotateY: 0 } : { opacity: 0, rotateY: -90 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <motion.div
                  className="feature-icon"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <feature.icon />
                </motion.div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default About

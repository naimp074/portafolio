import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa'

const Projects = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const projects = [
    {
      title: 'E-Commerce Moderno',
      description: 'Plataforma de comercio electrónico completa con carrito de compras, pagos y panel de administración.',
      tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#6366f1'
    },
    {
      title: 'App de Tareas',
      description: 'Aplicación de gestión de tareas con drag & drop, categorías y recordatorios en tiempo real.',
      tech: ['React', 'Firebase', 'Framer Motion'],
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#8b5cf6'
    },
    {
      title: 'Dashboard Analytics',
      description: 'Panel de control interactivo con gráficos en tiempo real y visualización de datos avanzada.',
      tech: ['React', 'D3.js', 'Python', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#ec4899'
    },
    {
      title: 'Red Social',
      description: 'Red social moderna con chat en tiempo real, publicaciones y sistema de seguimiento.',
      tech: ['React', 'Socket.io', 'Express', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#f59e0b'
    },
    {
      title: 'Portafolio Personal',
      description: 'Sitio web personal con animaciones fluidas y diseño responsivo moderno.',
      tech: ['React', 'Framer Motion', 'CSS3'],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#10b981'
    },
    {
      title: 'API RESTful',
      description: 'API robusta con autenticación JWT, documentación Swagger y rate limiting.',
      tech: ['Node.js', 'Express', 'JWT', 'Swagger'],
      image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800',
      github: 'https://github.com',
      demo: 'https://demo.com',
      color: '#3b82f6'
    }
  ]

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
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut'
      }
    }
  }

  return (
    <section id="projects" className="projects" ref={ref}>
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        <motion.div className="section-header">
          <motion.span
            className="section-number"
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
            transition={{ delay: 0.2, type: 'spring' }}
          >
            03
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ delay: 0.3 }}
          >
            Proyectos
          </motion.h2>
        </motion.div>

        <motion.div
          className="projects-grid"
          variants={containerVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              className="project-card"
              variants={itemVariants}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              whileHover={{ y: -10 }}
              style={{
                '--project-color': project.color
              }}
            >
              <motion.div
                className="project-image"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <img src={project.image} alt={project.title} />
                <motion.div
                  className="project-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaGithub />
                  </motion.a>
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaExternalLinkAlt />
                  </motion.a>
                </motion.div>
              </motion.div>

              <div className="project-content">
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                >
                  {project.title}
                </motion.h3>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  {project.description}
                </motion.p>
                <motion.div
                  className="project-tech"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                >
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="tech-tag"
                      whileHover={{ scale: 1.1, y: -2 }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 + techIndex * 0.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Projects

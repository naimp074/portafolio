import { useEffect, useRef } from 'react'
import './AnimatedBackground.css'

const AnimatedBackground = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationFrameId
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let time = 0

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resizeCanvas()

    // Partículas principales
    const particles = []
    const particleCount = 80

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 3 + 1
        this.speedX = (Math.random() - 0.5) * 0.5
        this.speedY = (Math.random() - 0.5) * 0.5
        this.opacity = Math.random() * 0.6 + 0.2
        this.colorIndex = Math.floor(Math.random() * 3)
        this.colors = ['#6366f1', '#8b5cf6', '#ec4899']
        this.pulseSpeed = Math.random() * 0.02 + 0.01
        this.pulsePhase = Math.random() * Math.PI * 2
      }

      update() {
        // Movimiento base
        this.x += this.speedX
        this.y += this.speedY

        // Efecto de onda
        this.x += Math.sin(time * 0.5 + this.y * 0.01) * 0.3
        this.y += Math.cos(time * 0.3 + this.x * 0.01) * 0.3

        // Influencia del mouse
        const dx = mouseX - this.x
        const dy = mouseY - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 300) {
          const force = (300 - distance) / 300
          this.x += (dx / distance) * force * 0.5
          this.y += (dy / distance) * force * 0.5
        }

        // Rebote en los bordes
        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1

        // Mantener dentro del canvas
        this.x = Math.max(0, Math.min(canvas.width, this.x))
        this.y = Math.max(0, Math.min(canvas.height, this.y))

        // Pulso de opacidad
        this.opacity = 0.3 + Math.sin(time * this.pulseSpeed + this.pulsePhase) * 0.3
      }

      draw() {
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 3)
        gradient.addColorStop(0, this.colors[this.colorIndex])
        gradient.addColorStop(0.5, this.colors[this.colorIndex] + '80')
        gradient.addColorStop(1, this.colors[this.colorIndex] + '00')
        
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    // Crear partículas
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    // Interactividad con el mouse
    const handleMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      time += 0.02
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Actualizar y dibujar partículas
      particles.forEach((particle) => {
        particle.update()
        particle.draw()
      })

      // Dibujar conexiones con gradientes
      particles.forEach((particle, i) => {
        particles.slice(i + 1).forEach((otherParticle) => {
          const dx = particle.x - otherParticle.x
          const dy = particle.y - otherParticle.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 180) {
            const opacity = (1 - distance / 180) * 0.4
            const gradient = ctx.createLinearGradient(
              particle.x, particle.y,
              otherParticle.x, otherParticle.y
            )
            
            gradient.addColorStop(0, particle.colors[particle.colorIndex] + Math.floor(opacity * 255).toString(16).padStart(2, '0'))
            gradient.addColorStop(0.5, '#8b5cf6' + Math.floor(opacity * 255).toString(16).padStart(2, '0'))
            gradient.addColorStop(1, otherParticle.colors[otherParticle.colorIndex] + Math.floor(opacity * 255).toString(16).padStart(2, '0'))

            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(otherParticle.x, otherParticle.y)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 1.5
            ctx.stroke()
          }
        })
      })

      // Dibujar ondas de fondo
      for (let i = 0; i < 3; i++) {
        const waveY = canvas.height / 2 + Math.sin(time * 0.3 + i * Math.PI / 3) * 100
        const gradient = ctx.createLinearGradient(0, waveY - 50, 0, waveY + 50)
        gradient.addColorStop(0, `rgba(99, 102, 241, ${0.05 - i * 0.01})`)
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${0.08 - i * 0.01})`)
        gradient.addColorStop(1, `rgba(99, 102, 241, ${0.05 - i * 0.01})`)
        
        ctx.fillStyle = gradient
        ctx.fillRect(0, waveY - 50, canvas.width, 100)
      }

      animationFrameId = requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      resizeCanvas()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="animated-background" />
}

export default AnimatedBackground

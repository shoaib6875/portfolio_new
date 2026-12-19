import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const DESKTOP_PARTICLE_COUNT = 54
const MOBILE_PARTICLE_COUNT = 30

function createParticle() {
  return {
    x: Math.random(),
    y: Math.random(),
    z: Math.random(),
    vx: (Math.random() - 0.5) * 0.035,
    vy: (Math.random() - 0.5) * 0.035,
    vz: (Math.random() - 0.5) * 0.12,
    indigo: Math.random() > 0.7,
  }
}

export default function Background3D() {
  const canvasRef = useRef(null)
  const { theme } = useTheme()
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return undefined

    let width = 0
    let height = 0
    let pixelRatio = 1
    let animationFrame = 0
    let previousTime = 0
    let particles = []
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)

      const particleCount = width < 640 ? MOBILE_PARTICLE_COUNT : DESKTOP_PARTICLE_COUNT
      if (particles.length !== particleCount) {
        particles = Array.from({ length: particleCount }, createParticle)
      }
    }

    const draw = (time = 0) => {
      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 1 / 60
      previousTime = time
      pointer.x += (pointer.targetX - pointer.x) * 0.035
      pointer.y += (pointer.targetY - pointer.y) * 0.035
      context.clearRect(0, 0, width, height)

      const focalLength = Math.max(320, Math.min(width, height) * 1.15)
      const projected = particles.map((particle) => {
        if (!shouldReduceMotion) {
          particle.x += particle.vx * delta
          particle.y += particle.vy * delta
          particle.z += particle.vz * delta

          if (particle.x < 0 || particle.x > 1) particle.vx *= -1
          if (particle.y < 0 || particle.y > 1) particle.vy *= -1
          if (particle.z < 0 || particle.z > 1) particle.vz *= -1
          particle.x = Math.max(0, Math.min(1, particle.x))
          particle.y = Math.max(0, Math.min(1, particle.y))
          particle.z = Math.max(0, Math.min(1, particle.z))
        }

        const depth = 80 + particle.z * 520
        const scale = focalLength / (focalLength + depth)
        return {
          x: width / 2 + (particle.x * width - width / 2) * scale + pointer.x * scale,
          y: height / 2 + (particle.y * height - height / 2) * scale + pointer.y * scale,
          scale,
          depth: particle.z,
          indigo: particle.indigo,
        }
      })

      const linkedCounts = new Uint8Array(projected.length)
      const maxDistance = Math.max(105, Math.min(165, Math.min(width, height) * 0.2))
      const lineColor = theme === 'dark' ? '56, 189, 248' : '100, 116, 139'
      const lineOpacity = theme === 'dark' ? 0.15 : 0.08

      for (let first = 0; first < projected.length; first += 1) {
        if (linkedCounts[first] >= 3) continue
        for (let second = first + 1; second < projected.length; second += 1) {
          if (linkedCounts[second] >= 3) continue
          const dx = projected[first].x - projected[second].x
          const dy = projected[first].y - projected[second].y
          const distance = Math.hypot(dx, dy)
          if (distance > maxDistance) continue

          const alpha = (1 - distance / maxDistance) * lineOpacity
          context.beginPath()
          context.moveTo(projected[first].x, projected[first].y)
          context.lineTo(projected[second].x, projected[second].y)
          context.strokeStyle = `rgba(${lineColor}, ${alpha})`
          context.lineWidth = 0.7
          context.stroke()
          linkedCounts[first] += 1
          linkedCounts[second] += 1
        }
      }

      projected.forEach((particle) => {
        const color = theme === 'dark'
          ? particle.indigo ? '99, 102, 241' : '56, 189, 248'
          : particle.indigo ? '99, 102, 241' : '100, 116, 139'
        const opacity = theme === 'dark' ? 0.18 + (1 - particle.depth) * 0.2 : 0.11 + (1 - particle.depth) * 0.13
        const radius = (1 + (1 - particle.depth) * 1.25) * particle.scale
        context.beginPath()
        context.arc(particle.x, particle.y, radius, 0, Math.PI * 2)
        context.fillStyle = `rgba(${color}, ${opacity})`
        context.fill()
      })
    }

    const animate = (time) => {
      animationFrame = 0
      if (document.hidden) return
      draw(time)
      if (!shouldReduceMotion) animationFrame = window.requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (shouldReduceMotion) {
        draw()
      } else if (!document.hidden && animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(animate)
      }
    }

    const handleResize = () => {
      resizeCanvas()
      startAnimation()
    }

    const handlePointerMove = (event) => {
      pointer.targetX = (event.clientX / width - 0.5) * 24
      pointer.targetY = (event.clientY / height - 0.5) * 20
    }

    const handlePointerLeave = () => {
      pointer.targetX = 0
      pointer.targetY = 0
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrame) window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
      } else {
        startAnimation()
      }
    }

    resizeCanvas()
    startAnimation()
    window.addEventListener('resize', handleResize, { passive: true })
    if (!shouldReduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerleave', handlePointerLeave)
    }
    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [shouldReduceMotion, theme])

  return (
    <div className="background3d-layer pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="background3d-orb background3d-orb-cyan" />
      <div className="background3d-orb background3d-orb-indigo" />
      <canvas ref={canvasRef} className="background3d-canvas" />
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  originX: number
  originY: number
  vx: number
  vy: number
  size: number
  alpha: number
}

export default function HeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    if (window.matchMedia('(max-width: 768px)').matches) return

    const pointer = { x: 0, y: 0, active: false, strength: 0, lastMove: 0 }
    let particles: Particle[] = []
    let rows: Particle[][] = []
    let width = 0
    let height = 0
    let frame = 0

    const createParticles = () => {
      particles = []
      rows = []

      const mobile = width < 720
      const gap = mobile ? 34 : 28
      const marginX = mobile ? 18 : 28
      const marginY = mobile ? 76 : 70

      let rowIndex = 0
      for (let y = marginY; y < height - marginY * 0.35; y += gap) {
        const row: Particle[] = []

        for (let x = marginX; x < width - marginX; x += gap) {
          const wave = Math.sin((x * 0.015) + rowIndex * 0.75) * 3
          const originX = x + (Math.random() - 0.5) * 3
          const originY = y + wave + (Math.random() - 0.5) * 3
          const particle = {
            x: originX,
            y: originY,
            originX,
            originY,
            vx: 0,
            vy: 0,
            size: Math.random() * 1.05 + 0.8,
            alpha: Math.random() * 0.34 + 0.26,
          }

          row.push(particle)
          particles.push(particle)
        }

        rows.push(row)
        rowIndex += 1
      }
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 1.7)

      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      createParticles()
    }

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = clientX - rect.left
      pointer.y = clientY - rect.top
      pointer.active =
        pointer.x >= 0 &&
        pointer.x <= rect.width &&
        pointer.y >= 0 &&
        pointer.y <= rect.height
      pointer.lastMove = performance.now()
    }

    const onMouseMove = (event: MouseEvent) => updatePointer(event.clientX, event.clientY)
    const onPointerMove = (event: PointerEvent) => updatePointer(event.clientX, event.clientY)
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0]
      if (touch) updatePointer(touch.clientX, touch.clientY)
    }
    const onPointerLeave = () => {
      pointer.active = false
    }

    const drawCursorField = () => {
      if (pointer.strength <= 0.01) return

      const radius = width < 720 ? 120 : 190
      const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius)
      glow.addColorStop(0, `rgba(255,255,255,${0.18 * pointer.strength})`)
      glow.addColorStop(0.32, `rgba(255,255,255,${0.05 * pointer.strength})`)
      glow.addColorStop(1, 'rgba(255,255,255,0)')

      ctx.fillStyle = glow
      ctx.fillRect(0, 0, width, height)

      ctx.beginPath()
      ctx.arc(pointer.x, pointer.y, width < 720 ? 48 : 68, 0, Math.PI * 2)
      ctx.strokeStyle = `rgba(255,255,255,${0.2 * pointer.strength})`
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const drawLine = (a: Particle, b: Particle) => {
      const distance = Math.hypot(a.x - b.x, a.y - b.y)
      const limit = width < 720 ? 54 : 48
      if (distance > limit) return

      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(b.x, b.y)
      ctx.strokeStyle = `rgba(255,255,255,${(1 - distance / limit) * 0.2})`
      ctx.lineWidth = 1
      ctx.stroke()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      if (pointer.active && performance.now() - pointer.lastMove > 2600) {
        pointer.active = false
      }

      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.22
      drawCursorField()

      const mobile = width < 720
      const radius = mobile ? 122 : 198
      const voidRadius = mobile ? 52 : 76
      const push = mobile ? 105 : 230
      const pull = 0.075
      const friction = 0.72

      for (const particle of particles) {
        let targetX = particle.originX
        let targetY = particle.originY

        if (pointer.strength > 0.01) {
          const dx = particle.originX - pointer.x
          const dy = particle.originY - pointer.y
          const distance = Math.hypot(dx, dy)

          if (distance < radius && distance > 0.001) {
            const directionX = dx / distance
            const directionY = dy / distance
            const normalized = 1 - distance / radius
            const core = distance < voidRadius ? 2.35 : 1
            const force = normalized * normalized * core * pointer.strength

            targetX += directionX * force * push
            targetY += directionY * force * push
          }
        }

        particle.vx += (targetX - particle.x) * pull
        particle.vy += (targetY - particle.y) * pull
        particle.vx *= friction
        particle.vy *= friction
        particle.x += particle.vx
        particle.y += particle.vy
      }

      for (let rowIndex = 0; rowIndex < rows.length; rowIndex++) {
        const row = rows[rowIndex]
        const nextRow = rows[rowIndex + 1]

        for (let colIndex = 0; colIndex < row.length; colIndex++) {
          const particle = row[colIndex]
          const right = row[colIndex + 1]
          const down = nextRow?.[colIndex]
          const diagonal = nextRow?.[colIndex + 1]

          if (right) drawLine(particle, right)
          if (down) drawLine(particle, down)
          if (diagonal) drawLine(particle, diagonal)
        }
      }

      for (const particle of particles) {
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${particle.alpha})`
        ctx.fill()
      }

      frame = window.requestAnimationFrame(tick)
    }

    resize()
    tick()

    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('touchmove', onTouchMove, { passive: true })
    document.addEventListener('mouseleave', onPointerLeave, { passive: true })

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('touchmove', onTouchMove)
      document.removeEventListener('mouseleave', onPointerLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero-particles" aria-hidden="true" />
}

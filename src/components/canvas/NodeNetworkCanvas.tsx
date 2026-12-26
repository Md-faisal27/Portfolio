import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../../hooks'
import type { ThemeMode } from '../../types/portfolio'

interface NodePoint {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  phase: number
  baseAlpha: number
}

interface NetworkPalette {
  node: string
  accent: string
  edge: string
  nodeAlpha: number
  edgeAlpha: number
  cursorRadius: number
}

const NETWORK_PALETTES: Record<ThemeMode, NetworkPalette> = {
  dark: {
    node: '148, 163, 184',
    accent: '45, 212, 191',
    edge: '148, 163, 184',
    nodeAlpha: 0.42,
    edgeAlpha: 0.14,
    cursorRadius: 210,
  },
  light: {
    node: '51, 65, 85',
    accent: '15, 118, 110',
    edge: '51, 65, 85',
    nodeAlpha: 0.34,
    edgeAlpha: 0.12,
    cursorRadius: 195,
  },
}

interface NodeNetworkCanvasProps {
  theme: ThemeMode
}

export function NodeNetworkCanvas({ theme }: NodeNetworkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const reducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let isVisible = true
    let isTabVisible = !document.hidden
    let nodes: NodePoint[] = []

    const pointer = { x: -9999, y: -9999, active: false }
    const colors = NETWORK_PALETTES[theme]

    const createNodes = () => {
      const area = width * height
      const count = Math.max(28, Math.min(72, Math.round(area / 19000)))
      nodes = Array.from({ length: count }, (_, i) => {
        const u = Math.random()
        const x =
          width >= 900 ? width * (0.04 + 0.94 * Math.pow(u, 0.8)) : width * Math.random()
        const y = height * (0.05 + 0.9 * Math.random())
        const speed = 0.22 + Math.random() * 0.28
        const angle = Math.random() * Math.PI * 2
        return {
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: i % 7 === 0 ? 2.8 : 1.5 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          baseAlpha: 0.45 + Math.random() * 0.5,
        }
      })
    }

    const drawFrame = (timestamp: number) => {
      ctx.clearRect(0, 0, width, height)

      const maxDist = Math.min(165, Math.max(105, width * 0.14))
      const cursorR = colors.cursorRadius

      if (!reducedMotion) {
        for (const n of nodes) {
          if (pointer.active) {
            const dx = pointer.x - n.x
            const dy = pointer.y - n.y
            const dist = Math.hypot(dx, dy)
            if (dist > 14 && dist < cursorR) {
              const force = (1 - dist / cursorR) * 0.018
              n.vx += (dx / dist) * force
              n.vy += (dy / dist) * force
            }
          }

          const speed = Math.hypot(n.vx, n.vy)
          if (speed > 0.65) {
            n.vx = (n.vx / speed) * 0.65
            n.vy = (n.vy / speed) * 0.65
          } else if (speed < 0.14) {
            n.vx *= 1.02
            n.vy *= 1.02
          }

          n.x += n.vx
          n.y += n.vy

          if (n.x < -12) n.x = width + 12
          if (n.x > width + 12) n.x = -12
          if (n.y < -12) n.y = height + 12
          if (n.y > height + 12) n.y = -12
        }
      }

      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist >= maxDist) continue

          const proximity = 1 - dist / maxDist
          let nearCursor = 0
          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5
            const my = (a.y + b.y) * 0.5
            const cd = Math.hypot(pointer.x - mx, pointer.y - my)
            if (cd < cursorR) nearCursor = 1 - cd / cursorR
          }

          ctx.strokeStyle =
            nearCursor > 0.08
              ? `rgba(${colors.accent}, ${proximity * (0.14 + nearCursor * 0.36)})`
              : `rgba(${colors.edge}, ${proximity * colors.edgeAlpha})`

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }

      if (pointer.active) {
        for (const n of nodes) {
          const dist = Math.hypot(pointer.x - n.x, pointer.y - n.y)
          if (dist < cursorR * 0.85) {
            const strength = 1 - dist / (cursorR * 0.85)
            ctx.strokeStyle = `rgba(${colors.accent}, ${strength * 0.28})`
            ctx.beginPath()
            ctx.moveTo(pointer.x, pointer.y)
            ctx.lineTo(n.x, n.y)
            ctx.stroke()
          }
        }
      }

      for (const n of nodes) {
        const pulse = reducedMotion ? 1 : 0.86 + Math.sin(timestamp * 0.0016 + n.phase) * 0.14
        let highlight = 0
        if (pointer.active) {
          const cd = Math.hypot(pointer.x - n.x, pointer.y - n.y)
          if (cd < cursorR) highlight = 1 - cd / cursorR
        }

        if (highlight > 0.12) {
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.radius + 4 * highlight, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${colors.accent}, ${highlight * 0.16})`
          ctx.fill()

          ctx.beginPath()
          ctx.arc(n.x, n.y, n.radius * (1 + highlight * 0.35), 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${colors.accent}, ${0.55 + highlight * 0.45})`
          ctx.fill()
        } else {
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2)
          ctx.fillStyle =
            n.radius > 2.4
              ? `rgba(${colors.accent}, ${0.52 * pulse})`
              : `rgba(${colors.node}, ${colors.nodeAlpha * n.baseAlpha * pulse})`
          ctx.fill()
        }
      }
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, rect.width)
      height = Math.max(1, rect.height)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      createNodes()
      drawFrame(0)
    }

    const animate = (timestamp: number) => {
      if (!isVisible || !isTabVisible || reducedMotion) return
      drawFrame(timestamp)
      rafId = window.requestAnimationFrame(animate)
    }

    const startLoop = () => {
      if (reducedMotion || !isVisible || !isTabVisible) return
      window.cancelAnimationFrame(rafId)
      rafId = window.requestAnimationFrame(animate)
    }

    const parent = canvas.parentElement
    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      pointer.active = true
      if (reducedMotion) drawFrame(0)
    }

    const handlePointerLeave = () => {
      pointer.active = false
      if (reducedMotion) drawFrame(0)
    }

    const handleVisibility = () => {
      isTabVisible = !document.hidden
      if (isTabVisible) startLoop()
      else window.cancelAnimationFrame(rafId)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting)
        if (isVisible) startLoop()
        else window.cancelAnimationFrame(rafId)
      },
      { threshold: 0.02 },
    )

    resize()
    observer.observe(canvas)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', handleVisibility)
    parent?.addEventListener('pointermove', handlePointerMove)
    parent?.addEventListener('pointerleave', handlePointerLeave)
    if (!reducedMotion) startLoop()

    return () => {
      window.cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', handleVisibility)
      parent?.removeEventListener('pointermove', handlePointerMove)
      parent?.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [theme, reducedMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}

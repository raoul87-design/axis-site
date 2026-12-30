"use client"

import { useEffect, useRef } from "react"

// Four brand colors, fixed order — same as --grad in globals.css.
const COLORS = ["#22c55e", "#4f8df7", "#e8b240", "#b79cff"]
const LINE = "#3a463f"
const PAD = 8 // keeps the largest dot inside the canvas
const MAX_DELAY = 0.35

const clamp = (v) => Math.min(1, Math.max(0, v))
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2)

// Deterministic pseudo-random, so every dot keeps the same chaos position.
const rand = (n) => {
  const s = Math.sin(n * 127.1 + 11.7) * 43758.5453
  return s - Math.floor(s)
}

function makeDots(cols, rows, colorOf) {
  return Array.from({ length: cols * rows }, (_, i) => {
    const col = i % cols
    const row = Math.floor(i / cols)
    return {
      col,
      row,
      color: COLORS[colorOf(col, row)],
      chaosX: rand(i * 4 + 1),
      chaosY: rand(i * 4 + 2),
      delay: rand(i * 4 + 3) * MAX_DELAY,
      r: 5 + rand(i * 4 + 4) * 2,
    }
  })
}

const DESKTOP = { cols: 12, rows: 3, dots: makeDots(12, 3, (col) => Math.floor(col / 3)) }
const MOBILE = { cols: 5, rows: 4, dots: makeDots(5, 4, (_, row) => row) }

export default function OrderGrid() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const narrow = window.matchMedia("(max-width: 679.98px)")

    let width = 0
    let height = 0
    let raf = 0

    // 0 when the strip enters at the bottom, 1 once its middle reaches mid-viewport.
    function progress() {
      if (reduceMotion) return 1
      const vh = window.innerHeight
      return clamp((vh - canvas.getBoundingClientRect().top) / ((vh + height) / 2))
    }

    function draw() {
      raf = 0
      const { cols, rows, dots } = narrow.matches ? MOBILE : DESKTOP
      const p = progress()
      const gapX = (width - 2 * PAD) / (cols - 1)
      const gapY = Math.min(gapX, (height - 2 * PAD) / (rows - 1))
      const top = (height - gapY * (rows - 1)) / 2

      let done = 0
      const pts = dots.map((d) => {
        const t = ease(clamp((p - d.delay) / (1 - MAX_DELAY)))
        done += t / dots.length
        const x0 = PAD + d.chaosX * (width - 2 * PAD)
        const y0 = PAD + d.chaosY * (height - 2 * PAD)
        return {
          x: x0 + (PAD + d.col * gapX - x0) * t,
          y: y0 + (top + d.row * gapY - y0) * t,
        }
      })

      ctx.clearRect(0, 0, width, height)

      if (done > 0.7) {
        ctx.globalAlpha = clamp((done - 0.7) / 0.3)
        ctx.strokeStyle = LINE
        ctx.lineWidth = 1
        ctx.beginPath()
        dots.forEach((d, i) => {
          const neighbors = [d.col < cols - 1 && pts[i + 1], pts[i + cols]]
          neighbors.filter(Boolean).forEach((n) => {
            ctx.moveTo(pts[i].x, pts[i].y)
            ctx.lineTo(n.x, n.y)
          })
        })
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      dots.forEach((d, i) => {
        ctx.fillStyle = d.color
        ctx.beginPath()
        ctx.arc(pts[i].x, pts[i].y, d.r, 0, Math.PI * 2)
        ctx.fill()
      })
    }

    function schedule() {
      if (!raf) raf = requestAnimationFrame(draw)
    }

    function resize() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Resizing clears the canvas, so redraw in the same frame.
      cancelAnimationFrame(raf)
      draw()
    }

    resize()
    window.addEventListener("resize", resize)

    // Only listen to scroll while the strip is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) window.addEventListener("scroll", schedule, { passive: true })
      else window.removeEventListener("scroll", schedule)
      schedule()
    })
    if (!reduceMotion) observer.observe(canvas)

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="order-grid" aria-hidden="true" />
}

"use client"

import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

const MOTION = "(prefers-reduced-motion: no-preference)"
const MOUSE = `${MOTION} and (hover: hover) and (pointer: fine)`
// Only pin where the whole section fits below the nav; narrower means taller columns.
const PIN = [[1200, 620], [1000, 720], [680, 820]]
  .map(([w, h]) => `${MOUSE} and (min-width: ${w}px) and (min-height: ${h}px)`)
  .join(", ")

const NAV_HEIGHT = 72
const MAGNET_RADIUS = 80
const MAGNET_PULL = 0.15

// Document offset that ignores transforms, so running tweens don't skew it.
function docTop(el) {
  let y = 0
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop
  return y
}

function heroIntro() {
  const [plain, cursive] = document.querySelectorAll(".hero-h1-line")
  // The gradient line stays whole: splitting it breaks background-clip: text.
  const split = SplitText.create(plain, { type: "words", aria: "none" })
  const from = { opacity: 0, y: 40 }
  const to = { opacity: 1, y: 0, duration: 0.9, ease: "expo.out" }
  gsap.set(plain, { opacity: 1 })
  gsap
    .timeline({ onComplete: () => split.revert() })
    .fromTo(split.words, from, { ...to, stagger: 0.08 }, 0)
    .fromTo(cursive, from, to, split.words.length * 0.08 + 0.15)
}

// One scrubbed timeline per section, measured in scrolled pixels: every element
// starts as it enters the viewport, however tall the section is.
function revealSection(section, els) {
  if (!els.length) return
  const tl = gsap.timeline({ paused: true })
  const items = els.map((el) => {
    const tweens = [gsap.fromTo(el, { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 1, ease: "power1.out" })]
    const numeral = el.querySelector(".model-col-n")
    if (numeral) {
      tweens.push(gsap.to(numeral, { keyframes: { color: ["#9a9c94", "#22c55e", "#9a9c94"] }, duration: 1 }))
    }
    tweens.forEach((t) => tl.add(t, 0))
    return { el, tweens }
  })

  // Runs on every refresh, so offsets follow resizes and late fonts.
  function retime() {
    const vh = window.innerHeight
    const base = docTop(section)
    let prevTop = -1
    let row = 0
    let total = 0
    items.forEach(({ el, tweens }) => {
      const top = docTop(el) - base
      row = top === prevTop ? row + 1 : 0
      prevTop = top
      let start = top + row * vh * 0.04
      let end = start + vh * 0.2
      // Already on screen before any scrolling: finished at scroll position 0.
      if (base + top < vh) {
        end = Math.min(end, vh - base)
        start = Math.max(0, end - vh * 0.2)
      }
      tweens.forEach((t) => t.duration(end - start).startTime(start))
      total = Math.max(total, end)
    })
    // Not "+=": inside clamp() GSAP measures that from the section, not from start.
    return `clamp(top+=${Math.round(total)} bottom)`
  }

  ScrollTrigger.create({
    animation: tl,
    trigger: section,
    start: "top bottom",
    end: retime,
    scrub: 0.6,
  })
}

function pinServices(section, cols) {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: `clamp(center center+=${NAV_HEIGHT / 2})`,
      end: () => `+=${window.innerHeight * 0.6}`,
      pin: true,
      scrub: true,
    },
  })
  cols.forEach((col, i) => {
    tl.fromTo(col, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" }, i * 0.8)
  })
  tl.to({}, { duration: 0.3 }) // short hold before the pin releases
}

function magneticCta() {
  const link = document.querySelector(".contact-cta")
  const label = link.querySelector("em")
  const xTo = gsap.quickTo(label, "x", { duration: 0.6, ease: "power3" })
  const yTo = gsap.quickTo(label, "y", { duration: 0.6, ease: "power3" })

  function onMove(e) {
    const r = link.getBoundingClientRect()
    const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right)
    const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)
    const near = Math.hypot(dx, dy) < MAGNET_RADIUS
    xTo(near ? (e.clientX - (r.left + r.right) / 2) * MAGNET_PULL : 0)
    yTo(near ? (e.clientY - (r.top + r.bottom) / 2) * MAGNET_PULL : 0)
  }

  window.addEventListener("mousemove", onMove, { passive: true })
  return () => window.removeEventListener("mousemove", onMove)
}

function smoothScroll() {
  let lenis
  let cancelled = false
  const raf = (time) => lenis.raf(time * 1000)

  // Loaded on demand so touch devices never download it.
  import("lenis")
    .then(({ default: Lenis }) => {
      if (cancelled) return
      lenis = new Lenis({ autoRaf: false, anchors: true })
      lenis.on("scroll", ScrollTrigger.update)
      gsap.ticker.add(raf)
      gsap.ticker.lagSmoothing(0)
    })
    .catch(() => {}) // native scroll keeps working

  return () => {
    cancelled = true
    gsap.ticker.remove(raf)
    gsap.ticker.lagSmoothing(500, 33)
    lenis?.destroy()
  }
}

// Reduced motion matches none of these queries: the CSS then shows the end state.
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText)
    const mm = gsap.matchMedia()

    mm.add(MOTION, heroIntro)
    mm.add(MOUSE, smoothScroll)
    mm.add(MOUSE, magneticCta)
    mm.add({ motion: MOTION, pin: PIN }, ({ conditions }) => {
      if (!conditions.motion) return
      // In page order, so the pin's extra scroll distance reaches later sections.
      document.querySelectorAll("main > .section").forEach((section) => {
        const els = gsap.utils.toArray("[data-reveal]", section)
        const pinned = conditions.pin && section.id === "wat-we-doen"
        const cols = pinned ? els.filter((el) => el.matches(".model-col")) : []
        revealSection(section, els.filter((el) => !cols.includes(el)))
        if (pinned) pinServices(section, cols)
      })
    })

    // The pin adds height above later sections, so redo the jump of a deep link.
    if (window.location.hash.length > 1) {
      ScrollTrigger.refresh()
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }

    return () => mm.revert()
  }, [])

  return null
}

"use client"

import { useEffect } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"

const MOTION = "(prefers-reduced-motion: no-preference)"
const MOUSE = `${MOTION} and (hover: hover) and (pointer: fine)`
// Keep equal to the stacking query for .service in globals.css.
const PIN = `${MOUSE} and (min-width: 900px) and (min-height: 620px)`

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

// Counts the first number in data-count ("€ 412k") up from zero.
function countUp(el, vars) {
  const text = el.dataset.count
  const [match] = text.match(/\d+(,\d+)?/)
  const decimals = match.split(",")[1]?.length ?? 0
  const state = { v: 0 }
  const render = () => {
    el.textContent = text.replace(match, state.v.toFixed(decimals).replace(".", ","))
  }
  render()
  return gsap.to(state, { v: Number(match.replace(",", ".")), ease: "power1.out", ...vars, onUpdate: render })
}

function kpiTimeline(frag) {
  const tl = gsap.timeline()
  frag.querySelectorAll(".frag-value").forEach((el, i) => tl.add(countUp(el, { duration: 1 }), i * 0.15))
  tl.fromTo(frag.querySelectorAll(".frag-delta"), { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.15 }, 0.7)
  return tl
}

// The line draws from left to right with the dot riding on its tip.
function chartTimeline(frag) {
  const path = frag.querySelector(".frag-line")
  const dot = frag.querySelector(".frag-dot")
  const total = path.getTotalLength()
  const points = Array.from({ length: 61 }, (_, i) => path.getPointAtLength((total * i) / 60))
  const state = { x: 0 }
  const place = () => {
    const i = Math.max(1, points.findIndex((p) => p.x >= state.x * 240 - 0.01))
    const [a, b] = [points[i - 1], points[i]]
    const y = gsap.utils.mapRange(a.x, b.x, a.y, b.y, state.x * 240)
    gsap.set(dot, { x: 0, y: 0, xPercent: state.x * 100, yPercent: y })
  }
  place()
  return gsap
    .timeline({ defaults: { ease: "none" } })
    .to(state, { x: 1, duration: 1, onUpdate: place }, 0)
    .fromTo(frag.querySelector(".frag-plot svg"), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, 0)
    .fromTo(frag.querySelectorAll(".frag-action"), { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.3, stagger: 0.2, ease: "power2.out" }, 0.45)
}

function agentTimeline(frag) {
  const tl = gsap.timeline()
  const time = frag.querySelector(".frag-time")
  tl.fromTo(frag.querySelector(".frag-bubble"), { opacity: 0, y: 24, scale: 0.9, transformOrigin: "100% 100%" }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.6)" }, 0)
  tl.fromTo(time, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.6)
  tl.add(countUp(time, { duration: 2.9, ease: "none" }), 0.7)
  frag.querySelectorAll(".frag-step").forEach((step, i) => {
    tl.fromTo(step, { opacity: 0.25, x: 12 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }, 0.7 + i)
    tl.fromTo(step.querySelector(".frag-check"), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" }, 1.1 + i)
  })
  return tl
}

function phoneTimeline(frag) {
  const get = (s) => frag.querySelector(s)
  return gsap
    .timeline({ defaults: { ease: "power2.out" } })
    .fromTo(get(".frag-phone"), { y: 70, scale: 0.92 }, { y: 0, scale: 1, duration: 0.8 }, 0)
    .fromTo(frag.querySelectorAll(".frag-row"), { opacity: 0, x: 32 }, { opacity: 1, x: 0, duration: 0.5, stagger: 0.35 }, 0.4)
    .fromTo(get(".frag-button"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4 }, 1.5)
    .to(get(".frag-button"), { keyframes: { scale: [1, 0.94, 1] }, duration: 0.4 }, 2.1)
    .fromTo(get(".frag-tap"), { scale: 0, opacity: 0.55 }, { scale: 5, opacity: 0, duration: 0.5, immediateRender: false }, 2.2)
    .fromTo(get(".frag-toast"), { opacity: 0, y: -60 }, { opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.4)" }, 2.6)
}

// The only pin on the page. One timeline unit per panel, swaps around t = 1 and t = 2.
function pinServices(section) {
  const panels = gsap.utils.toArray(".service", section)
  const [dash, agent, phone] = gsap.utils.toArray(".frag", section)

  // Eased in late: on page load only the hero's own gradient is visible.
  gsap.fromTo(section, { "--glow-in": 0 }, {
    "--glow-in": 1,
    ease: "power2.in",
    scrollTrigger: { trigger: section, start: "clamp(top bottom)", end: `top ${NAV_HEIGHT}`, scrub: true },
  })

  // The figures count while the section scrolls in, the rest plays during the pin.
  ScrollTrigger.create({ animation: kpiTimeline(dash), trigger: section, start: "top 60%", end: `top ${NAV_HEIGHT}`, scrub: 0.6 })

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: section,
      start: `top ${NAV_HEIGHT}`,
      end: () => `+=${window.innerHeight * 2.2}`,
      pin: true,
      scrub: true,
    },
  })
  const play = (child, at, length) => tl.add(child.timeScale(child.duration() / length), at)

  tl.to(section.querySelectorAll(".services-progress i"), { scaleX: 1, duration: 1, stagger: 1 }, 0)
  panels.slice(1).forEach((panel, i) => {
    const t = i + 1
    tl.fromTo(panels[i], { opacity: 1, y: 0 }, { opacity: 0, y: -30, duration: 0.18, immediateRender: false }, t - 0.15)
    tl.fromTo(panel, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.18 }, t - 0.03)
    tl.set(panel, { zIndex: t }, t) // the visible panel stays selectable
  })
  play(chartTimeline(dash), 0, 0.6)
  play(agentTimeline(agent), 1.03, 0.62)
  play(phoneTimeline(phone), 2, 0.75)
}

// Stacked panels: every visual plays while it scrolls through the screen.
function playServices(section) {
  const [dash, agent, phone] = gsap.utils.toArray(".frag", section)
  const dashboard = gsap.timeline().add(kpiTimeline(dash), 0).add(chartTimeline(dash), 0.3)
  ;[[dash, dashboard], [agent, agentTimeline(agent)], [phone, phoneTimeline(phone)]].forEach(([trigger, animation]) => {
    ScrollTrigger.create({ animation, trigger, start: "top 75%", end: "top 20%", scrub: 0.6 })
  })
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
        revealSection(section, els)
        if (section.id !== "wat-we-doen") return
        if (conditions.pin) pinServices(section)
        else playServices(section)
      })
      return () => {
        document.querySelectorAll("[data-count]").forEach((el) => (el.textContent = el.dataset.count))
      }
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

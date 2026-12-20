// Parallax langit + orbit: lapisan bergerak beda kedalaman mengikuti
// mouse (desktop), kemiringan perangkat (mobile, bila tersedia), dan
// scroll halus sebagai cadangan. Nilai --parallax-x / --parallax-y
// (-1..1) di :root digerakkan dengan lerp supaya halus, tidak patah.
export default defineNuxtPlugin(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  const root = document.documentElement
  const clamp = (v: number) => Math.max(-1, Math.min(1, v))

  // Sasaran dari mouse / kemiringan perangkat, dan dari scroll.
  let aimX = 0
  let aimY = 0
  let scrollY01 = 0
  // Posisi saat ini (hasil lerp).
  let curX = 0
  let curY = 0
  let raf = 0
  let running = false

  const target = () => ({
    x: clamp(aimX),
    // Scroll menggeser lapisan sedikit ke atas saat halaman turun.
    y: clamp(aimY * 0.75 - scrollY01 * 0.45),
  })

  const tick = () => {
    const t = target()
    curX += (t.x - curX) * 0.055
    curY += (t.y - curY) * 0.055
    root.style.setProperty('--parallax-x', curX.toFixed(4))
    root.style.setProperty('--parallax-y', curY.toFixed(4))
    if (Math.abs(t.x - curX) > 0.0004 || Math.abs(t.y - curY) > 0.0004) {
      raf = requestAnimationFrame(tick)
    } else {
      running = false
    }
  }
  const kick = () => {
    if (!running && !document.hidden) {
      running = true
      raf = requestAnimationFrame(tick)
    }
  }

  // Desktop: mouse bergerak.
  window.addEventListener('pointermove', (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    aimX = clamp((e.clientX / window.innerWidth) * 2 - 1)
    aimY = clamp((e.clientY / window.innerHeight) * 2 - 1)
    kick()
  }, { passive: true })
  document.documentElement.addEventListener('mouseleave', () => {
    aimX = 0
    aimY = 0
    kick()
  })

  // Mobile: kemiringan perangkat bila event-nya tersedia (tanpa memaksa
  // popup izin). Pembacaan pertama jadi titik nol supaya tidak melompat.
  let baseGamma: number | null = null
  let baseBeta: number | null = null
  window.addEventListener('deviceorientation', (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return
    if (baseGamma == null || baseBeta == null) {
      baseGamma = e.gamma
      baseBeta = e.beta
      return
    }
    aimX = clamp((e.gamma - baseGamma) / 28)
    aimY = clamp((e.beta - baseBeta) / 28)
    kick()
  }, { passive: true })

  // Cadangan + pelengkap: parallax scroll halus.
  const onScroll = () => {
    scrollY01 = clamp(window.scrollY / Math.max(window.innerHeight, 1))
    kick()
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf)
      running = false
    } else {
      kick()
    }
  })
})

// Tilt 3D halus untuk kartu & timeline di semua halaman.
// Mengikuti posisi mouse, kembali mulus saat mouse pergi.
export default defineNuxtPlugin(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  if (window.matchMedia('(hover: none)').matches) return

  const MAX = 7 // derajat
  const bound = new WeakSet<HTMLElement>()

  function bind(el: HTMLElement) {
    if (bound.has(el)) return
    bound.add(el)
    el.classList.add('tilt-3d')
    let raf = 0
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        el.style.transform =
          `perspective(900px) rotateX(${((0.5 - py) * MAX).toFixed(2)}deg) ` +
          `rotateY(${((px - 0.5) * MAX).toFixed(2)}deg) translateY(-3px)`
        el.style.setProperty('--glow-x', `${px * 100}%`)
        el.style.setProperty('--glow-y', `${py * 100}%`)
      })
    })
    el.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf)
      el.style.transform = ''
    })
  }

  function scan() {
    document
      .querySelectorAll<HTMLElement>('.card, .timeline li')
      .forEach(bind)
  }

  const observer = new MutationObserver(scan)
  observer.observe(document.body, { childList: true, subtree: true })
  scan()
})

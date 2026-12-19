export default defineNuxtPlugin((nuxtApp) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible')
        io.unobserve(e.target)
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

  const scan = () => {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(el => io.observe(el))
  }
  nuxtApp.hook('page:finish', () => requestAnimationFrame(scan))
  nuxtApp.hook('app:mounted', scan)
})

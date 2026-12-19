// Reveal aman-gagal (perbaikan bug navigasi 2026-12-20):
// Dulu .reveal default opacity:0 dan scan hanya jalan di hook page:finish.
// Dengan pageTransition mode "out-in", halaman baru belum masuk DOM saat
// page:finish terpicu, jadi elemen halaman tujuan tidak pernah ter-observe
// dan kontennya hilang permanen (terutama saat klik balik ke menu sebelumnya).
//
// Sekarang:
// - Elemen hanya disembunyikan bila plugin ini jalan (html.reveal-ready);
//   tanpa JS / plugin gagal, konten tetap tampil.
// - Scan jalan di banyak momen: mount, page:finish, akhir transisi halaman,
//   setiap route change (langsung + setelah transisi selesai), dan
//   MutationObserver untuk node baru yang masuk DOM kapan pun.
// - Elemen yang sudah di dalam viewport langsung ditampilkan tanpa
//   menunggu IntersectionObserver.
// - Jaring pengaman: elemen di viewport yang masih tersembunyi setelah
//   jeda singkat dipaksa tampil.
export default defineNuxtPlugin((nuxtApp) => {
  const showAll = () => {
    document.querySelectorAll('.reveal:not(.is-visible)')
      .forEach(el => el.classList.add('is-visible'))
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches
    || !('IntersectionObserver' in window)) {
    nuxtApp.hook('app:mounted', showAll)
    nuxtApp.hook('page:finish', showAll)
    return
  }

  document.documentElement.classList.add('reveal-ready')

  const inViewport = (el: Element) => {
    const r = el.getBoundingClientRect()
    return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth
  }

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible')
        io.unobserve(e.target)
      }
    }
  }, { threshold: 0.05, rootMargin: '0px 0px -4% 0px' })

  let safetyTimer: ReturnType<typeof setTimeout> | undefined
  const scan = () => {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
      if (inViewport(el)) {
        el.classList.add('is-visible')
        io.unobserve(el)
      } else {
        io.observe(el)
      }
    })
    // Jaring pengaman: apa pun yang di viewport tidak boleh tetap hilang.
    clearTimeout(safetyTimer)
    safetyTimer = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => {
        if (inViewport(el)) el.classList.add('is-visible')
      })
    }, 900)
  }

  let queued = false
  const queueScan = () => {
    if (queued) return
    queued = true
    requestAnimationFrame(() => { queued = false; scan() })
  }

  // Node halaman baru masuk DOM setelah transisi out-in selesai;
  // MutationObserver menangkapnya kapan pun itu terjadi.
  const mo = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node instanceof Element
          && (node.classList.contains('reveal') || node.querySelector('.reveal'))) {
          queueScan()
          return
        }
      }
    }
  })
  mo.observe(document.body, { childList: true, subtree: true })

  nuxtApp.hook('app:mounted', queueScan)
  nuxtApp.hook('page:finish', queueScan)
  nuxtApp.hook('page:transition:finish', queueScan)

  const router = useRouter()
  router.afterEach(() => {
    queueScan()
    // Scan ulang setelah transisi halaman (.45s) benar-benar selesai,
    // dan sekali lagi sebagai pengaman scroll-restoration.
    setTimeout(queueScan, 520)
    setTimeout(queueScan, 1200)
  })

  window.addEventListener('scroll', queueScan, { passive: true })
  window.addEventListener('resize', queueScan, { passive: true })
})

<script setup>
const route = useRoute()
const progress = ref(0)
const showBar = ref(true)
const menuOpen = ref(false)
let timer
function runBar() {
  clearInterval(timer)
  showBar.value = true
  progress.value = 12
  timer = setInterval(() => {
    progress.value += Math.random() * 16
    if (progress.value >= 100) {
      progress.value = 100
      clearInterval(timer)
      setTimeout(() => { showBar.value = false }, 350)
    }
  }, 140)
}
onMounted(runBar)
watch(() => route.path, () => { runBar(); menuOpen.value = false })

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/pendidikan', label: 'Pendidikan' },
  { to: '/pekerjaan', label: 'Pekerjaan' },
  { to: '/hobi', label: 'Hobi' },
  { to: '/portofolio', label: 'Portofolio' },
]
</script>

<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-night-950/55 backdrop-blur-xl">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
      <NuxtLink to="/" class="flex items-center gap-3">
        <span class="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-mint-300 via-lav-300 to-blush-300 font-display text-xs font-bold text-night-950">FO</span>
        <span class="font-display text-[15px] font-semibold tracking-wide text-white">Fatia Oktaviani</span>
      </NuxtLink>
      <nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
        <NuxtLink
          v-for="link in links" :key="link.to" :to="link.to"
          class="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
          active-class="!bg-white/12 text-white ring-1 ring-white/15"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>
      <button
        class="grid h-10 w-10 place-items-center rounded-full text-slate-200 ring-1 ring-white/15 md:hidden"
        :aria-expanded="menuOpen" aria-label="Menu"
        @click="menuOpen = !menuOpen"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path v-if="!menuOpen" d="M4 7h16M4 12h16M4 17h16" />
          <path v-else d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
    <nav v-if="menuOpen" class="border-t border-white/10 px-5 py-3 md:hidden" aria-label="Navigasi seluler">
      <NuxtLink
        v-for="link in links" :key="link.to" :to="link.to"
        class="block rounded-xl px-4 py-3 text-[15px] font-medium text-slate-200 transition hover:bg-white/10"
        active-class="bg-white/10 text-white"
      >
        {{ link.label }}
      </NuxtLink>
    </nav>
    <div v-if="showBar" class="aurora-progress" aria-hidden="true">
      <div class="aurora-progress-fill" :style="{ width: progress + '%' }" />
    </div>
  </header>
</template>

<script setup>
const route = useRoute()
const progress = ref(0)
const showBar = ref(true)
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
watch(() => route.path, runBar)

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/pendidikan', label: 'Pendidikan' },
  { to: '/pekerjaan', label: 'Pekerjaan' },
  { to: '/hobi', label: 'Hobi' },
  { to: '/portofolio', label: 'Portofolio' },
]
</script>

<template>
  <header class="site-header">
    <div class="container nav">
      <NuxtLink to="/" class="brand">Fatia Oktaviani</NuxtLink>
      <nav class="nav-links" aria-label="Navigasi utama">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">
          {{ link.label }}
        </NuxtLink>
      </nav>
    </div>
    <div v-if="showBar" class="aurora-progress" aria-hidden="true">
      <div class="aurora-progress-fill" :style="{ width: progress + '%' }" />
    </div>
  </header>
</template>

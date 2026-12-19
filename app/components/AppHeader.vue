<script setup>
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
  </header>
</template>

<script setup>
const loading = ref(true)
onMounted(() => {
  setTimeout(() => { loading.value = false }, 1400)
})
</script>

<template>
  <div class="aurora-loader" :class="{ 'is-done': !loading }" aria-label="Memuat">
    <div class="ribbon r1" />
    <div class="ribbon r2" />
    <div class="ribbon r3" />
    <span class="star" style="top:12%;left:12%" />
    <span class="star" style="top:20%;left:78%;animation-delay:.4s" />
    <span class="star" style="top:34%;left:22%;animation-delay:.8s" />
    <span class="star" style="top:28%;left:60%;animation-delay:.2s" />
    <span class="star" style="top:44%;left:88%;animation-delay:.6s" />
    <div class="ring" />
    <div class="relative mt-6 font-display text-xl font-bold tracking-wide text-white">Fatia Oktaviani</div>
    <div class="relative mt-1 text-sm text-lav-200/80">Memuat aurora...</div>
    <div class="dots"><span /><span /><span /></div>
  </div>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

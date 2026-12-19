<script setup>
const loading = ref(true)
onMounted(() => {
  setTimeout(() => { loading.value = false }, 1400)
})
</script>

<template>
  <div v-if="loading" class="aurora-loader" aria-label="Memuat">
    <div class="ribbon r1" />
    <div class="ribbon r2" />
    <div class="ribbon r3" />
    <span class="star" style="top:12%;left:12%" />
    <span class="star" style="top:20%;left:78%;animation-delay:.4s" />
    <span class="star" style="top:34%;left:22%;animation-delay:.8s" />
    <span class="star" style="top:28%;left:60%;animation-delay:.2s" />
    <span class="star" style="top:44%;left:88%;animation-delay:.6s" />
    <div class="ring" />
    <div class="loader-name">Fatia Oktaviani</div>
    <div class="loader-sub">Memuat aurora...</div>
    <div class="dots"><span /><span /><span /></div>
  </div>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

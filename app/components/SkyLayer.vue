<script setup>
// Lapisan langit terjamin tampil (SSR, tanpa WebGL):
// kabut aurora lembut + bintang kecil tersebar di semua halaman.
const stars = Array.from({ length: 220 }, (_, i) => {
  const rand = (seed) => {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453
    return x - Math.floor(x)
  }
  return {
    cx: (rand(i + 1) * 1600).toFixed(1),
    cy: (rand(i + 501) * 900).toFixed(1),
    r: (0.7 + rand(i + 1001) * 1.5).toFixed(2),
    o: (0.35 + rand(i + 1501) * 0.65).toFixed(2),
    fill: i % 5 === 0 ? '#e6dbf7' : i % 7 === 0 ? '#d3bdf0' : '#ffffff',
    delay: `${(rand(i + 2001) * 4).toFixed(2)}s`,
    dur: `${(2.6 + rand(i + 2501) * 3).toFixed(2)}s`,
  }
})
</script>

<template>
  <div class="sky-layer" aria-hidden="true">
    <div class="sky-mist" />
    <svg class="sky-stars" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
      <circle
        v-for="(s, i) in stars" :key="i"
        class="sky-star"
        :cx="s.cx" :cy="s.cy" :r="s.r" :fill="s.fill" :opacity="s.o"
        :style="{ animationDelay: s.delay, animationDuration: s.dur }"
      />
    </svg>
  </div>
</template>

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
      <defs>
        <linearGradient id="meteor-streak" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#d8bfe8" stop-opacity="0" />
          <stop offset="0.78" stop-color="#d8bfe8" stop-opacity="0.7" />
          <stop offset="1" stop-color="#ffffff" stop-opacity="1" />
        </linearGradient>
      </defs>
      <!-- Meteor Referensi 1: garis runcing lavender, tanpa bola kepala,
           tanpa debu partikel. Jatuh pelan melengkung (gravitasi: awal
           pelan, makin cepat), jarang: satu tiap 14 detik. -->
      <g class="sky-meteor" opacity="0">
        <polygon points="0,8.5 252,5.5 300,9 252,12.5 0,9.5" fill="url(#meteor-streak)" />
        <animateMotion
          dur="14s" begin="3s" repeatCount="indefinite" rotate="auto"
          path="M 1350 60 Q 950 180 420 520"
          keyPoints="0;1;1" keyTimes="0;0.2;1" calcMode="spline"
          keySplines="0.5 0.05 0.8 0.45;0 0 1 1"
        />
        <animate
          attributeName="opacity" dur="14s" begin="3s" repeatCount="indefinite"
          values="0;1;1;0;0" keyTimes="0;0.02;0.16;0.2;1"
        />
      </g>
      <circle
        v-for="(s, i) in stars" :key="i"
        class="sky-star"
        :cx="s.cx" :cy="s.cy" :r="s.r" :fill="s.fill" :opacity="s.o"
        :style="{ animationDelay: s.delay, animationDuration: s.dur }"
      />
    </svg>
  </div>
</template>

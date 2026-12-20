<template>
  <!-- Orbit rancangan: 3 lingkaran konsentris tipis lavender
       + 1 elips orbit mint melintang horizontal melewati tengah.
       SVG inline (SSR) — pasti tampil, tidak bergantung WebGL.
       Gerakan kelihatan: tiap lingkaran berputar (arah bergantian)
       membawa titik planet kecil bercahaya; planet mint mengelilingi
       jalur elips. -->
  <svg
    class="orbit-rings"
    viewBox="0 0 640 520"
    fill="none"
    aria-hidden="true"
    role="presentation"
  >
    <defs>
      <radialGradient id="orbit-planet-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
        <stop offset="35%" stop-color="#a8e6c5" stop-opacity="0.75" />
        <stop offset="100%" stop-color="#a8e6c5" stop-opacity="0" />
      </radialGradient>
      <radialGradient id="orbit-dot-glow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9" />
        <stop offset="40%" stop-color="#c9aef2" stop-opacity="0.55" />
        <stop offset="100%" stop-color="#c9aef2" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Lapisan parallax cincin: gerak lebih terasa dari bintang/kabut.
         Pembungkus terpisah supaya transform parallax tidak bentrok
         dengan animasi putar tiap lingkaran di dalamnya. -->
    <g class="parallax-orbit-rings">
    <!-- Lingkaran luar: berputar searah jarum jam, planet lavender -->
    <g class="orbit-ring orbit-ring-outer">
      <circle cx="320" cy="260" r="238" stroke="#c9aef2" stroke-opacity="0.85" stroke-width="1.6" />
      <circle cx="320" cy="22" r="11" fill="url(#orbit-dot-glow)" />
      <circle cx="320" cy="22" r="3.6" fill="#e6dbf7" />
    </g>

    <!-- Lingkaran tengah: berputar berlawanan arah, titik mint -->
    <g class="orbit-ring orbit-ring-mid">
      <circle cx="320" cy="260" r="198" stroke="#c9aef2" stroke-opacity="0.65" stroke-width="1.4" />
      <circle cx="518" cy="260" r="8" fill="url(#orbit-planet-glow)" opacity="0.8" />
      <circle cx="518" cy="260" r="2.8" fill="#a8e6c5" />
    </g>

    <!-- Lingkaran dalam: berputar searah jarum jam lebih cepat, titik blush -->
    <g class="orbit-ring orbit-ring-inner">
      <circle cx="320" cy="260" r="158" stroke="#c9aef2" stroke-opacity="0.5" stroke-width="1.3" />
      <circle cx="320" cy="418" r="7" fill="url(#orbit-dot-glow)" opacity="0.7" />
      <circle cx="320" cy="418" r="2.4" fill="#f2b8d0" />
    </g>
    </g>

    <!-- Lapisan parallax paling depan: elips mint + planetnya -->
    <g class="parallax-orbit-front">
    <!-- Elips mint melintang + planet mengelilingi jalurnya -->
    <g class="orbit-ellipse">
      <ellipse cx="320" cy="260" rx="312" ry="86" stroke="#8fd8b4" stroke-opacity="0.75" stroke-width="1.4" />
      <g class="orbit-planet">
        <circle r="14" fill="url(#orbit-planet-glow)" />
        <circle r="4.6" fill="#d9f5e6" />
        <animateMotion
          dur="16s"
          repeatCount="indefinite"
          path="M 8 260 A 312 86 0 1 0 632 260 A 312 86 0 1 0 8 260"
        />
      </g>
      <g class="orbit-planet">
        <circle r="9" fill="url(#orbit-dot-glow)" opacity="0.85" />
        <circle r="2.8" fill="#e6dbf7" />
        <animateMotion
          dur="16s"
          begin="-8s"
          repeatCount="indefinite"
          path="M 8 260 A 312 86 0 1 0 632 260 A 312 86 0 1 0 8 260"
        />
      </g>
    </g>

    <circle cx="320" cy="260" r="2.4" fill="#ffffff" fill-opacity="0.9" />
    </g>
  </svg>
</template>

<template>
  <!-- Orbit rancangan: 3 lingkaran konsentris tipis lavender
       + 1 elips orbit mint melintang horizontal melewati tengah.
       SVG inline (SSR) — pasti tampil, tidak bergantung WebGL. -->
  <svg
    class="orbit-rings"
    viewBox="0 0 640 520"
    fill="none"
    aria-hidden="true"
    role="presentation"
  >
    <g class="orbit-spin">
      <circle cx="320" cy="260" r="238" stroke="#c9aef2" stroke-opacity="0.85" stroke-width="1.6" />
      <circle cx="320" cy="260" r="198" stroke="#c9aef2" stroke-opacity="0.65" stroke-width="1.4" />
      <circle cx="320" cy="260" r="158" stroke="#c9aef2" stroke-opacity="0.5" stroke-width="1.3" />
    </g>
    <g class="orbit-ellipse">
      <ellipse cx="320" cy="260" rx="312" ry="86" stroke="#8fd8b4" stroke-opacity="0.75" stroke-width="1.4" />
    </g>
    <circle cx="320" cy="260" r="2.4" fill="#ffffff" fill-opacity="0.9" />
  </svg>
</template>

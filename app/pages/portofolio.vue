<script setup>
useHead({ title: 'Portofolio — Fatia Oktaviani' })

const projects = [
  {
    tag: 'Game Mobile · Rilis',
    title: 'Letter Rain',
    desc: 'Game mobile hand-drawn dari Sketch Dev Studio, sudah rilis di Google Play Store.',
    link: 'https://sketchdev.my.id',
    linkLabel: 'Lihat di Sketch Dev Studio',
  },
  {
    tag: 'Game Mobile · Closed Testing',
    title: 'Letter Snake',
    desc: 'Game ular kata bergaya sketsa pensil, saat ini dalam tahap closed testing.',
    link: 'https://sketchdev.my.id',
    linkLabel: 'Lihat di Sketch Dev Studio',
  },
  {
    tag: 'Web Game',
    title: 'Tile Sketsa',
    desc: 'Game mencocokkan ubin bertema sketsa alat tulis.',
  },
  {
    tag: 'Web Game',
    title: 'Tebak Angka',
    desc: 'Game web tebak angka.',
  },
  {
    tag: 'Web Game',
    title: 'Benang Kusut',
    desc: 'Game web puzzle benang kusut.',
  },
  {
    tag: 'Web Game',
    title: 'Geser Angka',
    desc: 'Game web geser angka.',
  },
  {
    tag: 'Web Game',
    title: 'Game Perbedaan',
    desc: 'Game mencari perbedaan gambar bergaya sketsa pensil, 100 level.',
  },
  {
    tag: 'Konten Animasi',
    title: 'Peta Pengetahuan',
    desc: 'Seri video animasi pengetahuan umum “Kenapa? Kok bisa?” — Instagram @petapengetahuan_, Facebook Page Petapengetahuan.',
    link: 'https://www.facebook.com/petapengetahuan',
    linkLabel: 'Lihat Facebook Page',
  },
]
</script>

<template>
  <span class="eyebrow">Portofolio</span>
  <h1>Portofolio</h1>
  <p class="lead">
    Game, proyek web, dan konten yang sudah saya buat.
  </p>

  <div class="grid">
    <article v-for="project in projects" :key="project.title" class="card">
      <span class="tag">{{ project.tag }}</span>
      <h3>{{ project.title }}</h3>
      <p>{{ project.desc }}</p>
      <a
        v-if="project.link"
        :href="project.link"
        target="_blank"
        rel="noopener"
        class="card-link"
      >
        {{ project.linkLabel }} →
      </a>
    </article>
  </div>

  <div class="placeholder">
    <strong>Diisi nanti:</strong> tautan langsung tiap proyek (Play Store,
    demo web, repositori), gambar/screenshot proyek, dan proyek lain yang
    ingin ditampilkan.
  </div>
</template>

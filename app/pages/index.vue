<script setup>
useHead({ title: 'Fatia Oktaviani — Beranda' })
</script>

<template>
  <section class="hero-banner"><div class="hero">
    <div class="avatar" aria-hidden="true">FO</div>
    <div class="hero-text">
      <span class="eyebrow">Halo, saya</span>
      <h1>Fatia Oktaviani</h1>
      <p class="lead">
        Mahasiswa Sistem Komputer di Universitas Pamulang Kampus Serang,
        mobile developer, dan founder Sketch Dev Studio. Saya membuat game
        mobile dan konten animasi pengetahuan umum.
      </p>
      <div class="btn-row">
        <NuxtLink to="/portofolio" class="btn">Lihat Portofolio</NuxtLink>
        <a href="https://sketchdev.my.id" target="_blank" rel="noopener" class="btn ghost">
          Sketch Dev Studio
        </a>
      </div>
    </div>
    </div>
  </section>

  <h2>Sekilas tentang saya</h2>
  <div class="grid">
    <article class="card">
      <span class="tag">Pendidikan</span>
      <h3>Sistem Komputer (S1)</h3>
      <p>Universitas Pamulang, Kampus Serang.</p>
      <NuxtLink to="/pendidikan" class="card-link">Selengkapnya →</NuxtLink>
    </article>
    <article class="card">
      <span class="tag">Pekerjaan</span>
      <h3>Sketch Dev Studio</h3>
      <p>Mengembangkan game mobile hand-drawn, di antaranya Letter Rain dan Letter Snake.</p>
      <NuxtLink to="/pekerjaan" class="card-link">Selengkapnya →</NuxtLink>
    </article>
    <article class="card">
      <span class="tag">Konten</span>
      <h3>Peta Pengetahuan</h3>
      <p>Animasi pengetahuan umum “Kenapa? Kok bisa?” di Instagram dan Facebook.</p>
      <NuxtLink to="/portofolio" class="card-link">Lihat karya →</NuxtLink>
    </article>
  </div>

  <h2>Temukan saya</h2>
  <div class="grid">
    <article class="card">
      <h3>Sketch Dev Studio</h3>
      <p>
        Website: <a href="https://sketchdev.my.id" target="_blank" rel="noopener">sketchdev.my.id</a><br>
        Instagram: @sketch.dev.studio
      </p>
    </article>
    <article class="card">
      <h3>Peta Pengetahuan</h3>
      <p>
        Instagram: @petapengetahuan_<br>
        Facebook: <a href="https://www.facebook.com/petapengetahuan" target="_blank" rel="noopener">Petapengetahuan</a>
      </p>
    </article>
    <article class="card">
      <h3>Kontak</h3>
      <p>Diisi nanti — tambahkan email atau tautan kontak di sini.</p>
    </article>
  </div>
</template>

<script setup>
useHead({ title: 'Fatia Oktaviani — Beranda' })

const highlights = [
  {
    tag: 'Pendidikan',
    title: 'Sistem Komputer (S1)',
    desc: 'Universitas Pamulang, Kampus Serang.',
    to: '/pendidikan',
    label: 'Selengkapnya',
  },
  {
    tag: 'Pekerjaan',
    title: 'Sketch Dev Studio',
    desc: 'Game hand-drawn: Letter Rain & Letter Snake.',
    to: '/pekerjaan',
    label: 'Selengkapnya',
  },
  {
    tag: 'Konten',
    title: 'Peta Pengetahuan',
    desc: 'Animasi “Kenapa? Kok bisa?” di IG & Facebook.',
    to: '/portofolio',
    label: 'Lihat karya',
  },
]
</script>

<template>
  <!-- Hero tema rancangan: langit malam, kabut aurora lembut, cincin orbit -->
  <section class="relative">
    <div class="mx-auto w-full max-w-6xl px-5 pb-14 pt-36 sm:px-8 sm:pt-40">
      <div class="max-w-3xl">
        <p class="reveal flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] text-lav-200">
          <span class="h-px w-12 bg-mint-300" />
          Halo, saya
        </p>
        <h1 class="reveal mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-8xl" style="transition-delay:.08s">
          Fatia<br>
          <span class="text-lav-300">Oktaviani</span>
        </h1>
        <p class="reveal mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg" style="transition-delay:.16s">
          Mahasiswa Sistem Komputer · Mobile Developer<br>
          Founder Sketch Dev Studio — game mobile &amp; konten animasi.
        </p>
        <div class="reveal mt-10 flex flex-wrap gap-4" style="transition-delay:.24s">
          <NuxtLink
            to="/portofolio"
            class="rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-night-950 shadow-lg shadow-lav-400/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-lav-400/35"
          >
            Lihat Portofolio
          </NuxtLink>
          <a
            href="https://sketchdev.my.id" target="_blank" rel="noopener"
            class="rounded-full px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/35 backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
          >
            Sketch Dev Studio
          </a>
        </div>
      </div>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
    <h2 class="sr-only">Sekilas tentang saya</h2>
    <div class="grid gap-6 md:grid-cols-3">
      <article
        v-for="(item, i) in highlights" :key="item.title"
        class="reveal group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-lav-300/40 hover:bg-white/[0.06]"
        :style="{ transitionDelay: `${i * 0.08}s` }"
      >
        <span
          class="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-25 blur-2xl"
          :class="i === 0 ? 'bg-mint-300' : i === 1 ? 'bg-lav-300' : 'bg-blush-300'"
          aria-hidden="true"
        />
        <span class="inline-block rounded-full bg-lav-300/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-lav-200 ring-1 ring-lav-300/25">{{ item.tag }}</span>
        <h3 class="mt-6 font-display text-xl font-semibold text-white">{{ item.title }}</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-300">{{ item.desc }}</p>
        <NuxtLink :to="item.to" class="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-mint-300 transition group-hover:gap-3">
          {{ item.label }}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 12h16m0 0-6-6m6 6-6 6" /></svg>
        </NuxtLink>
      </article>
    </div>
  </section>

  <section class="mx-auto max-w-6xl px-5 pb-28 sm:px-8">
    <div class="reveal flex items-end justify-between gap-6">
      <h2 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">Temukan saya</h2>
      <span class="hidden h-px flex-1 bg-white/10 sm:block" />
    </div>
    <div class="mt-12 grid gap-6 md:grid-cols-3">
      <article class="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-mint-300/40">
        <h3 class="font-display text-lg font-semibold text-white">Sketch Dev Studio</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-300">
          Website:
          <a href="https://sketchdev.my.id" target="_blank" rel="noopener" class="font-medium text-mint-300 underline-offset-4 hover:underline">sketchdev.my.id</a><br>
          Instagram: @sketch.dev.studio
        </p>
      </article>
      <article class="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-blush-300/40" style="transition-delay:.08s">
        <h3 class="font-display text-lg font-semibold text-white">Peta Pengetahuan</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-300">
          Instagram: @petapengetahuan_<br>
          Facebook:
          <a href="https://www.facebook.com/petapengetahuan" target="_blank" rel="noopener" class="font-medium text-blush-300 underline-offset-4 hover:underline">Petapengetahuan</a>
        </p>
      </article>
      <article class="reveal rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 backdrop-blur-md" style="transition-delay:.16s">
        <h3 class="font-display text-lg font-semibold text-white">Kontak</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-400">Diisi nanti — tambahkan email atau tautan kontak di sini.</p>
      </article>
    </div>
  </section>
</template>

<script setup>
useHead({ title: 'Portofolio — Fatia Oktaviani' })

const projects = [
  {
    tag: 'Game Mobile · Rilis',
    title: 'Letter Rain',
    desc: 'Game mobile hand-drawn dari Sketch Dev Studio, sudah rilis di Google Play Store.',
    link: 'https://sketchdev.my.id',
    linkLabel: 'Lihat di Sketch Dev Studio',
    featured: true,
  },
  {
    tag: 'Game Mobile · Closed Testing',
    title: 'Letter Snake',
    desc: 'Game ular kata bergaya sketsa pensil, saat ini dalam tahap closed testing.',
    link: 'https://sketchdev.my.id',
    linkLabel: 'Lihat di Sketch Dev Studio',
    featured: true,
  },
  { tag: 'Web Game', title: 'Tile Sketsa', desc: 'Game mencocokkan ubin bertema sketsa alat tulis.' },
  { tag: 'Web Game', title: 'Tebak Angka', desc: 'Game web tebak angka.' },
  { tag: 'Web Game', title: 'Benang Kusut', desc: 'Game web puzzle benang kusut.' },
  { tag: 'Web Game', title: 'Geser Angka', desc: 'Game web geser angka.' },
  { tag: 'Web Game', title: 'Game Perbedaan', desc: 'Game mencari perbedaan gambar bergaya sketsa pensil, 100 level.' },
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
  <section class="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">
    <PageHeader
      eyebrow="Portofolio"
      title="Portofolio"
      lead="Game, proyek web, dan konten yang sudah saya buat."
    />

    <div class="mt-16 grid gap-6 sm:grid-cols-2">
      <article
        v-for="(project, i) in projects" :key="project.title"
        class="reveal group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-lav-300/40 hover:bg-white/[0.07] sm:p-10"
        :class="{ 'sm:col-span-2 lg:col-span-1': false }"
        :style="{ transitionDelay: `${(i % 2) * 0.08}s` }"
      >
        <div
          class="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full opacity-25 blur-3xl transition duration-700 group-hover:opacity-50"
          :class="i % 3 === 0 ? 'bg-mint-300' : i % 3 === 1 ? 'bg-lav-300' : 'bg-blush-300'"
          aria-hidden="true"
        />
        <div class="relative">
          <div class="flex items-center justify-between gap-4">
            <span class="inline-block rounded-full bg-lav-300/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-lav-200 ring-1 ring-lav-300/25">{{ project.tag }}</span>
            <span class="font-display text-sm font-bold text-white/25">{{ String(i + 1).padStart(2, '0') }}</span>
          </div>
          <h3 class="mt-7 font-display text-2xl font-semibold tracking-tight text-white">{{ project.title }}</h3>
          <p class="mt-3 max-w-md text-[15px] leading-relaxed text-slate-300">{{ project.desc }}</p>
          <a
            v-if="project.link"
            :href="project.link" target="_blank" rel="noopener"
            class="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-mint-300 transition group-hover:gap-3"
          >
            {{ project.linkLabel }}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M7 17 17 7m0 0H8m9 0v9" /></svg>
          </a>
        </div>
      </article>
    </div>

    <div class="reveal mt-12 rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 text-[15px] leading-relaxed text-slate-400 backdrop-blur-md">
      <strong class="text-slate-200">Diisi nanti:</strong> tautan langsung tiap proyek (Play Store,
      demo web, repositori), gambar/screenshot proyek, dan proyek lain yang
      ingin ditampilkan.
    </div>
  </section>
</template>

<script setup>
useHead({ title: 'Pekerjaan — Fatia Oktaviani' })
const skills = [
  { title: 'Flutter & Dart', desc: 'Pengembangan game dan aplikasi mobile.' },
  { title: 'Game Development', desc: 'Desain dan pengembangan game kasual hand-drawn.' },
  { title: 'Animasi & Konten', desc: 'Produksi video animasi edukasi format vertikal.' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">
    <PageHeader
      eyebrow="Pekerjaan"
      title="Pekerjaan & Pengalaman"
      lead="Saya mengembangkan game dan aplikasi mobile, serta membuat konten animasi edukasi."
    />

    <div class="mt-16 space-y-0">
      <div class="reveal relative border-l border-white/12 pb-14 pl-8 sm:pl-12">
        <span class="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-mint-300 to-lav-300 ring-4 ring-night-950" />
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-mint-300">Founder / Mobile Developer</p>
        <h2 class="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">Sketch Dev Studio</h2>
        <p class="mt-4 max-w-2xl leading-relaxed text-slate-300">
          Studio game mobile dengan gaya hand-drawn. Game yang dikembangkan
          antara lain Letter Rain (sudah rilis di Play Store) dan Letter Snake
          (closed testing). Website:
          <a href="https://sketchdev.my.id" target="_blank" rel="noopener" class="font-medium text-mint-300 underline-offset-4 hover:underline">sketchdev.my.id</a>,
          Instagram @sketch.dev.studio.
        </p>
      </div>
      <div class="reveal relative border-l border-white/12 pl-8 sm:pl-12" style="transition-delay:.08s">
        <span class="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-blush-300 to-lav-300 ring-4 ring-night-950" />
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-blush-300">Content Creator</p>
        <h2 class="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">Peta Pengetahuan</h2>
        <p class="mt-4 max-w-2xl leading-relaxed text-slate-300">
          Membuat video animasi pengetahuan umum vertikal bergaya “Kenapa?
          Kok bisa?” untuk Instagram @petapengetahuan_ dan Facebook Page
          Petapengetahuan.
        </p>
      </div>
    </div>

    <div class="reveal mt-14 rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 text-[15px] leading-relaxed text-slate-400 backdrop-blur-md">
      <strong class="text-slate-200">Diisi nanti:</strong> riwayat pekerjaan atau magang lain, periode
      kerja, dan deskripsi tanggung jawabnya.
    </div>

    <h2 class="reveal mt-20 font-display text-3xl font-bold tracking-tight text-white">Keahlian</h2>
    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <article
        v-for="(skill, i) in skills" :key="skill.title"
        class="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-lav-300/40 hover:bg-white/[0.07]"
        :style="{ transitionDelay: `${i * 0.08}s` }"
      >
        <span class="font-display text-sm font-bold text-lav-300/70">0{{ i + 1 }}</span>
        <h3 class="mt-4 font-display text-lg font-semibold text-white">{{ skill.title }}</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-300">{{ skill.desc }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
useHead({ title: 'Pendidikan — Fatia Oktaviani' })
const skills = [
  { title: 'Mobile Programming', desc: 'Flutter & Dart, pengembangan aplikasi Android.' },
  { title: 'Sistem & Jaringan', desc: 'Konsep sistem komputer, jaringan, dan teknologi terkait.' },
  { title: 'Diisi nanti', desc: 'Tambahkan mata kuliah favorit atau bidang minat lainnya di sini.' },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">
    <PageHeader
      eyebrow="Pendidikan"
      title="Tentang Pendidikan"
      lead="Riwayat pendidikan dan bidang yang saya pelajari."
    />

    <div class="relative mt-16 space-y-14 border-l border-white/12 pl-8 sm:pl-12">
      <div class="reveal relative" style="transition-delay:.1s">
        <span class="absolute -left-[39px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-blush-300 to-lav-300 ring-4 ring-night-950 sm:-left-[55px]" />
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-blush-300">Pendidikan sebelumnya · Lulus 2021</p>
        <h2 class="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">SMK Kesehatan Husada Pratama</h2>
        <p class="mt-4 max-w-2xl leading-relaxed text-slate-300">Jurusan Keperawatan.</p>
      </div>

      <div class="reveal relative" style="transition-delay:.18s">
        <span class="absolute -left-[39px] top-2 h-3.5 w-3.5 rounded-full bg-gradient-to-br from-mint-300 to-lav-300 ring-4 ring-night-950 sm:-left-[55px]" />
        <p class="text-xs font-semibold uppercase tracking-[0.24em] text-mint-300">Sedang berjalan · Masuk 2022</p>
        <h2 class="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">S1 Sistem Komputer</h2>
        <p class="mt-4 max-w-2xl leading-relaxed text-slate-300">
          Universitas Pamulang, Kampus Serang. Fokus belajar antara lain
          pemrograman mobile (Flutter &amp; Dart, Android), serta topik sistem
          dan jaringan komputer.
        </p>
      </div>
    </div>

    <h2 class="reveal mt-20 font-display text-3xl font-bold tracking-tight text-white">Keahlian yang dipelajari</h2>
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

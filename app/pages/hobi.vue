<script setup>
useHead({ title: 'Hobi — Fatia Oktaviani' })
const hobbies = [
  {
    tag: 'Teknologi & AI',
    title: 'Belajar teknologi baru dan AI',
    desc: 'Saya senang mengikuti perkembangan teknologi dan kecerdasan buatan, lalu mencoba menerapkannya langsung — misalnya saat mengembangkan game di Sketch Dev Studio dan mengerjakan proyek-proyek kuliah.',
    accent: 'mint',
  },
  {
    tag: 'Konten Edukasi',
    title: 'Membuat konten edukasi animasi',
    desc: 'Saya suka membuat video animasi pengetahuan umum bergaya “Kenapa? Kok bisa?” lewat Peta Pengetahuan, mengubah hal-hal yang bikin penasaran jadi tontonan singkat yang mudah dipahami.',
    accent: 'blush',
  },
]
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">
    <PageHeader
      eyebrow="Hobi"
      title="Hobi & Minat"
      lead="Hal-hal yang saya sukai di luar kuliah dan pekerjaan."
    />

    <div class="mt-14 grid gap-6 md:grid-cols-2">
      <article
        v-for="(hobby, i) in hobbies" :key="hobby.title"
        class="reveal relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-lav-300/40 hover:bg-white/[0.07] sm:p-10"
        :style="{ transitionDelay: `${i * 0.08}s` }"
      >
        <span
          aria-hidden="true"
          class="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl"
          :class="hobby.accent === 'mint' ? 'bg-mint-300/15' : 'bg-blush-300/15'"
        />
        <span
          class="relative inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ring-1"
          :class="hobby.accent === 'mint'
            ? 'bg-mint-300/15 text-mint-300 ring-mint-300/25'
            : 'bg-blush-300/15 text-blush-300 ring-blush-300/25'"
        >{{ hobby.tag }}</span>
        <h3 class="relative mt-6 font-display text-xl font-semibold text-white sm:text-2xl">{{ hobby.title }}</h3>
        <p class="relative mt-3 text-[15px] leading-relaxed text-slate-300">{{ hobby.desc }}</p>
      </article>
    </div>
  </section>
</template>

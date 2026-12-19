<script setup>
useHead({ title: 'Hobi — Fatia Oktaviani' })
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 pb-28 pt-36 sm:px-8">
    <PageHeader
      eyebrow="Hobi"
      title="Hobi & Minat"
      lead="Hal-hal yang saya sukai di luar kuliah dan pekerjaan."
    />

    <div class="reveal mt-14 rounded-3xl border border-dashed border-white/20 bg-white/[0.03] p-8 text-[15px] leading-relaxed text-slate-400 backdrop-blur-md">
      <strong class="text-slate-200">Diisi nanti:</strong> bagian ini masih contoh. Ganti kartu-kartu
      di bawah dengan hobi yang sebenarnya, misalnya nama hobi dan cerita
      singkat kenapa menyukainya.
    </div>

    <div class="mt-10 grid gap-6 md:grid-cols-3">
      <article
        v-for="n in 3" :key="n"
        class="reveal rounded-3xl border border-white/10 bg-white/[0.045] p-8 backdrop-blur-md transition duration-500 hover:-translate-y-1.5 hover:border-lav-300/40 hover:bg-white/[0.07]"
        :style="{ transitionDelay: `${(n - 1) * 0.08}s` }"
      >
        <span class="inline-block rounded-full bg-lav-300/15 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-lav-200 ring-1 ring-lav-300/25">Contoh</span>
        <h3 class="mt-6 font-display text-lg font-semibold text-white">Nama Hobi {{ n }}</h3>
        <p class="mt-3 text-[15px] leading-relaxed text-slate-300">Cerita singkat tentang hobi ini — diisi nanti.</p>
      </article>
    </div>
  </section>
</template>

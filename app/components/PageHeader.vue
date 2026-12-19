<script setup>
defineProps({
  eyebrow: { type: String, required: true },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
})
</script>

<template>
  <div class="reveal">
    <p class="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.28em] text-lav-300">
      <span class="h-px w-10 bg-gradient-to-r from-mint-300 to-lav-300" />
      {{ eyebrow }}
    </p>
    <h1 class="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
      {{ title }}
    </h1>
    <p v-if="lead" class="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
      {{ lead }}
    </p>
  </div>
</template>

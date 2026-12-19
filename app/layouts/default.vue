<template>
  <div class="relative flex min-h-screen flex-col">
    <AuroraBackground />
    <SkyLayer />
    <AppHeader />
    <main class="relative z-10 flex-1">
      <slot />
    </main>
    <footer class="relative z-10 border-t border-white/10 bg-night-950/60 backdrop-blur-xl">
      <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-slate-400 sm:flex-row sm:px-8">
        <p>© {{ new Date().getFullYear() }} Fatia Oktaviani</p>
        <p class="flex items-center gap-2">
          <span class="h-1.5 w-1.5 rounded-full bg-mint-300" />
          Sketch Dev Studio · Peta Pengetahuan
        </p>
        <p>
          <a href="mailto:fatiaoktaviani777@gmail.com" class="font-medium text-lav-300 underline-offset-4 hover:underline">fatiaoktaviani777@gmail.com</a>
        </p>
        <p>Nuxt · Tailwind CSS · Three.js</p>
      </div>
    </footer>
  </div>
</template>

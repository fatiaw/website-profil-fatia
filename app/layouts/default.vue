<template>
  <div>
    <AuroraBackground />
    <AppHeader />
    <main class="container">
      <slot />
    </main>
    <footer class="site-footer">
      <div class="container">
        © {{ new Date().getFullYear() }} Fatia Oktaviani · Dibuat dengan Nuxt.js
      </div>
    </footer>
  </div>
</template>

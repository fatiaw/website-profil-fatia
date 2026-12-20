import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Fatia Oktaviani — Profil',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Website profil Fatia Oktaviani — mahasiswa Sistem Komputer, mobile developer.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: 'data:image/jpeg;base64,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' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Sora:wght@500;600;700;800&display=swap',
        },
      ],
    },
  },
})

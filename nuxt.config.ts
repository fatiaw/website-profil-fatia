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

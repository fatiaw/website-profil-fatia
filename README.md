# Website Profil Fatia Oktaviani

Website profil pribadi dibuat dengan [Nuxt](https://nuxt.com) (Nuxt 4, Vue 3).

## Halaman

- `/` — Beranda / profil
- `/pendidikan` — Tentang Pendidikan
- `/pekerjaan` — Pekerjaan & pengalaman
- `/hobi` — Hobi & minat (masih placeholder, isi dengan hobi sebenarnya)
- `/portofolio` — Portofolio proyek

## Cara menjalankan

```bash
cd ~/workspace/website-profil-fatia
npm install
npm run dev
```

Lalu buka http://localhost:3000

## Build

```bash
npm run build     # build server
npm run generate  # hasilkan situs statis di .output/public
npm run preview   # pratinjau hasil build
```

## Struktur

```
app/
  app.vue            # root
  layouts/default.vue
  components/AppHeader.vue  # navigasi
  pages/             # halaman (index, pendidikan, pekerjaan, hobi, portofolio)
  assets/css/main.css
nuxt.config.ts
```

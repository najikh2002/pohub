// nuxt.config.ts
export default defineNuxtConfig({
  compatibilityDate: '2026-06-11',
  devtools: {
    enabled: true
  },

  // Mengaktifkan struktur folder Nuxt 4 v-future
  future: {
    compatibilityVersion: 4,
  },

  // Daftarkan modul yang digunakan
  modules: [
    '@nuxt/ui',
    '@nuxtjs/supabase'
  ],

  // Konfigurasi Supabase agar aman di sisi client
  // supabase: {
  //   redirect: false // Matikan auto-redirect login karena customer tidak butuh login
  // }
})
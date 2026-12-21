export default defineNuxtConfig({
  ssr: true, // SSR روشن است تا موتورهای جستجو محتوا را کامل ببینند (سئو)
  devtools: { enabled: true },
  modules: ["@pinia/nuxt"],

  app: {
    head: {
      htmlAttrs: { lang: "fa", dir: "rtl" },
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png" },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&family=Lalezar&display=swap",
        },
      ],
    },
    pageTransition: { name: "page", mode: "out-in" },
  },

  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || "http://localhost:4000/api",
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || "http://localhost:3000",
    },
  },

  css: ["~/assets/css/main.css"],

  nitro: {
    routeRules: {
      "/admin/**": { ssr: false },
      "/developer/**": { ssr: false },
    },
  },
});

import tailwindcss from "@tailwindcss/vite";

const baseURL = process.env.NUXT_APP_BASE_URL || "/";

export default defineNuxtConfig({
  compatibilityDate: "2026-12-05",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  modules: ["@nuxtjs/color-mode"],
  colorMode: {
    preference: "system",
    fallback: "dark",
    storageKey: "x-chat-bots-color-mode",
    classSuffix: "",
  },
  app: {
    baseURL,
    buildAssetsDir: "assets",
    head: {
      title: "X-Chat Bots",
      meta: [
        { name: "description", content: "浏览、筛选并复制可直接用于 X-Chat 的 SOUL 人设。" },
        { name: "theme-color", content: "#020617" },
      ],
    },
  },
  nitro: {
    preset: "static",
  },
  experimental: {
    payloadExtraction: false,
    renderJsonPayloads: false,
  },
  typescript: {
    strict: true,
  },
  vite: {
    plugins: [tailwindcss()],
  },
});

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true, timeline: { enabled: true } },
  modules: [
    '@nuxt/eslint',
    '@unocss/nuxt',
    [
      '@vee-validate/nuxt',
      {
        autoImports: true,
        componentNames: {
          Form: 'VeeForm',
          Field: 'VeeField',
          FieldArray: 'VeeFieldArray',
          ErrorMessage: 'VeeErrorMessage',
        },
      },
    ],
  ],
  nitro: {
    firebase: {
      gen: 2,
    },
  },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
  },
  eslint: { config: { standalone: false } },
  unocss: { nuxtLayers: true },
})

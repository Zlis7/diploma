export default defineNuxtPlugin(() => {
  const nuxtApp = useNuxtApp()

  const waitForAuth = () => {
    if (nuxtApp.$auth) {
      const { initAuth } = useAuth()
      initAuth()
    }
    else {
      setTimeout(waitForAuth, 10) // ждём появления $auth
    }
  }

  waitForAuth()
})

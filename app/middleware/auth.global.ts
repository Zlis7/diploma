import { watch } from 'vue'

export default defineNuxtRouteMiddleware((to) => {
  // На сервере ничего не делаем — защита будет на клиенте
  if (import.meta.server)
    return

  const { user, loading } = useAuth()

  function checkAccess() {
    const protectedPaths = ['/session', '/tasks', '/user']
    const isProtected = protectedPaths.some(path => to.path.startsWith(path))
    const isAuthPath = to.path.startsWith('/auth')

    if (!user.value && isProtected) {
      return navigateTo('/auth')
    }

    if (user.value && isAuthPath) {
      return navigateTo('/session')
    }
  }

  // Если состояние загружается, ждём, но с таймаутом 2 секунды
  if (loading.value) {
    return new Promise((resolve) => {
      const timeout = setTimeout(() => {
        unwatch()
        console.warn('Auth loading timeout, assuming not authenticated')
        resolve(checkAccess())
      }, 2000)

      const unwatch = watch(loading, (newVal) => {
        if (!newVal) {
          clearTimeout(timeout)
          unwatch()
          resolve(checkAccess())
        }
      })
    })
  }
  else {
    return checkAccess()
  }
})

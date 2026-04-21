import type { MaybeRef } from 'vue'
import { ref as dbRef, onValue, update } from 'firebase/database'
import { toRef } from 'vue'

export function useUserProfile(_uid: MaybeRef<string | null>) {
  const uid = toRef(_uid)

  if (!import.meta.client) {
    return {
      profile: ref(null),
      loading: ref(false),
      updateSettings: async () => {},
    }
  }

  const { $database } = useNuxtApp()
  const profile = ref<any>(null)
  const loading = ref(true)

  const userRef = computed(() =>
    uid.value ? dbRef($database, `users/${uid.value}`) : null,
  )

  let unsubscribe: (() => void) | undefined

  const subscribe = () => {
    if (!userRef.value)
      return
    unsubscribe = onValue(userRef.value, (snapshot) => {
      profile.value = snapshot.val()
      loading.value = false
    })
  }

  const unsubscribeProfile = () => {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = undefined
    }
  }

  watch(userRef, (newRef) => {
    unsubscribeProfile()
    profile.value = null
    loading.value = true
    if (newRef) {
      subscribe()
    }
    else {
      loading.value = false
    }
  }, { immediate: true })

  onUnmounted(() => {
    unsubscribeProfile()
  })

  const updateSettings = async (settings: any) => {
    if (!uid.value)
      return
    const userSettingsRef = dbRef($database, `users/${uid.value}`)
    await update(userSettingsRef, settings)
  }

  return {
    profile,
    loading,
    updateSettings,
  }
}

import { ref, watch, type ComputedRef } from 'vue'
import { ref as dbRef, set, update, onValue } from 'firebase/database'
import { nanoid } from 'nanoid'

export const useSessions = (uid: ComputedRef<string | null>) => {
  const { $database } = useNuxtApp()
  const sessions = ref<any[]>([])
  const loading = ref(true)

  if (process.client) {
    watch(uid, (newUid) => {
      if (!newUid) {
        sessions.value = []
        loading.value = false
        return
      }

      const sessionsRef = dbRef($database, `sessions/${newUid}`)
      const unsubscribe = onValue(sessionsRef, (snapshot) => {
        const data = snapshot.val()
        if (data) {
          sessions.value = Object.entries(data).map(([id, value]) => ({
            id,
            ...(value as object),
          }))
        } else {
          sessions.value = []
        }
        loading.value = false
      })

      return unsubscribe
    }, { immediate: true })
  }

  const addSession = async (name: string, durationMinutes: number) => {
    if (!uid.value) throw new Error('Пользователь не авторизован')

    const sessionId = nanoid()
    const invitationKey = nanoid(10)
    const panelKey = nanoid(10)

    const sessionData = {
      id: sessionId,
      name,
      description: '',
      dateLimit: Date.now() + durationMinutes * 60 * 1000,
      urlLimitInvitation: `/invitation/${invitationKey}`,
      panelKey,
      createdAt: Date.now(),
    }

    const sessionRef = dbRef($database, `sessions/${uid.value}/${sessionId}`)
    await set(sessionRef, sessionData)

    const panelIndexRef = dbRef($database, `panelKeys/${panelKey}`)
    await set(panelIndexRef, {
      uid: uid.value,
      sessionId,
    })

    const invitationIndexRef = dbRef($database, `invitationKeys/${invitationKey}`)
    await set(invitationIndexRef, {
      uid: uid.value,
      sessionId,
    })

    return sessionData
  }

  const updateSession = async (sessionId: string, updates: any) => {
    if (!uid.value) return
    const sessionRef = dbRef($database, `sessions/${uid.value}/${sessionId}`)
    await update(sessionRef, updates)
  }

  const deleteSessionCascade = async (sessionData: {
    id: string
    uid: string
    panelKey: string
    urlLimitInvitation: string
  }) => {
    const { id: sessionId, uid: sessionUid, panelKey, urlLimitInvitation } = sessionData

    const invitationKey = urlLimitInvitation.split('/').pop()

    const updates: any = {}

    // Удаляем сессию
    updates[`sessions/${sessionUid}/${sessionId}`] = null

    // Удаляем индексы
    updates[`panelKeys/${panelKey}`] = null
    if (invitationKey) {
      updates[`invitationKeys/${invitationKey}`] = null
    }

    // Применяем все удаления атомарно
    await update(dbRef($database), updates)
  }

  return {
    sessions,
    loading,
    addSession,
    updateSession,
    deleteSessionCascade,
  }
}
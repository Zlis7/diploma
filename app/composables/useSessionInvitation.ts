import { ref as dbRef, get, push, set } from 'firebase/database'

export const useSessionInvitation = () => {
  const { $database } = useNuxtApp()

  const getSessionByInvitationId = async (invitationId: string) => {
    const indexRef = dbRef($database, `invitationKeys/${invitationId}`)
    const snap = await get(indexRef)
    const indexData = snap.val()
    if (!indexData) return null

    const { uid, sessionId } = indexData
    const sessionRef = dbRef($database, `sessions/${uid}/${sessionId}`)
    const sessionSnap = await get(sessionRef)
    const sessionData = sessionSnap.val()
    if (!sessionData) return null

    return {
      ...sessionData,
      uid,
      id: sessionId,
    }
  }

  const addRequest = async (uid: string, sessionId: string, data: any) => {
    const requestsRef = dbRef($database, `sessions/${uid}/${sessionId}/requests`)
    const newRequestRef = push(requestsRef)
    await set(newRequestRef, {
      ...data,
      dispatchDate: Date.now(),
    })
  }

  return {
    getSessionByInvitationId,
    addRequest,
  }
}
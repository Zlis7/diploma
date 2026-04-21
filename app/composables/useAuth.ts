import type { User } from 'firebase/auth'
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,

} from 'firebase/auth'

export function useAuth() {
  const { $auth } = useNuxtApp()
  const user = useState<User | null>('user', () => null)
  const loading = useState('auth-loading', () => true)

  let unsubscribe: (() => void) | undefined

  const initAuth = () => {
    if (!$auth) {
      console.error('Firebase Auth not available in useAuth.initAuth')
      return
    }
    if (unsubscribe)
      return
    console.log('initAuth: setting onAuthStateChanged')
    unsubscribe = onAuthStateChanged($auth, (firebaseUser) => {
      console.log('onAuthStateChanged: user =', firebaseUser?.email || null)
      user.value = firebaseUser
      loading.value = false
    }, (error) => {
      console.error('Auth state error:', error)
      loading.value = false
    })
  }

  const destroyAuth = () => {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = undefined
    }
  }

  const login = async (email: string, password: string) => {
    try {
      const userCredential = await signInWithEmailAndPassword($auth, email, password)
      user.value = userCredential.user
      return { success: true }
    }
    catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const register = async (name: string, email: string, password: string) => {
    try {
      const userCredential = await createUserWithEmailAndPassword($auth, email, password)
      await updateProfile(userCredential.user, { displayName: name })
      user.value = { ...userCredential.user, displayName: name } as User
      return { success: true }
    }
    catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  const logout = async () => {
    try {
      await signOut($auth)
      user.value = null
      return { success: true }
    }
    catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  return {
    user: readonly(user),
    loading: readonly(loading),
    initAuth,
    destroyAuth,
    login,
    register,
    logout,
  }
}

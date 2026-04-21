import type { MaybeRef } from 'vue'
import { ref as dbRef, onValue, push, remove, set, update } from 'firebase/database'
import { toRef } from 'vue'

export function useTasks(_uid: MaybeRef<string | null>) {
  const uid = toRef(_uid)

  if (!import.meta.client) {
    return {
      tasks: ref([]),
      loading: ref(false),
      addTask: async () => {},
      updateTask: async () => {},
      deleteTask: async () => {},
      updateOrder: async () => {},
    }
  }

  const { $database } = useNuxtApp()
  const tasks = ref<any[]>([])
  const loading = ref(true)

  const currentTasksRef = computed(() =>
    uid.value ? dbRef($database, `tasks/${uid.value}`) : null,
  )

  let unsubscribe: (() => void) | undefined

  function subscribeToRef(ref: any) {
    unsubscribe = onValue(ref, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const tasksArray = Object.entries(data).map(([id, value]: [string, any]) => ({
          id,
          ...value,
          order: value.order !== undefined ? Number(value.order) : Infinity,
        }))
        tasksArray.sort((a, b) => a.order - b.order)
        tasks.value = tasksArray
      }
      else {
        tasks.value = []
      }
      loading.value = false
    }, (error) => {
      console.error('❌ onValue error:', error)
      loading.value = false
    })
  }

  const unsubscribeTasks = () => {
    if (unsubscribe) {
      unsubscribe()
      unsubscribe = undefined
    }
  }

  watch(currentTasksRef, (newRef) => {
    unsubscribeTasks()
    tasks.value = []
    loading.value = true
    if (newRef) {
      subscribeToRef(newRef)
    }
    else {
      loading.value = false
    }
  }, { immediate: true })

  onUnmounted(() => {
    unsubscribeTasks()
  })

  const addTask = async () => {
    if (!uid.value || !currentTasksRef.value)
      return
    const newTaskRef = push(currentTasksRef.value)
    const maxOrder = tasks.value.reduce((max, t) => Math.max(max, t.order), -1)
    const newTask = {
      title: 'Новая задача',
      content: '',
      color: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`,
      order: maxOrder + 1,
    }
    await set(newTaskRef, newTask)
  }

  const updateTask = async (taskId: string, data: Partial<{ title: string, content: string, color: string }>) => {
    if (!uid.value)
      return
    const taskRef = dbRef($database, `tasks/${uid.value}/${taskId}`)
    await update(taskRef, data)
  }

  const deleteTask = async (taskId: string) => {
    if (!uid.value)
      return
    const taskRef = dbRef($database, `tasks/${uid.value}/${taskId}`)
    await remove(taskRef)
  }

  // Атомарное обновление порядка через мульти-путь
  const updateOrder = async (orderedIds: string[]) => {
    try {
      if (!uid.value)
        return
      const updates: Record<string, number> = {}
      orderedIds.forEach((id, index) => {
        updates[`${id}/order`] = index
      })
      const userTasksRef = dbRef($database, `tasks/${uid.value}`)
      await update(userTasksRef, updates)
    }
    catch (error) {
      console.error('❌ Order update failed:', error)
    }
  }

  return {
    tasks,
    loading,
    addTask,
    updateTask,
    deleteTask,
    updateOrder,
  }
}

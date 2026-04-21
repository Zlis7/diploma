<script setup lang="ts">
import { ref as dbRef, onValue } from 'firebase/database'

const props = defineProps<{
  uid: string
  sessionId: string
}>()

const emit = defineEmits(['close'])

const { $database } = useNuxtApp()
const requests = ref<any[]>([])
const loading = ref(true)

let unsubscribe: (() => void) | undefined

onMounted(() => {
  const requestsRef = dbRef(
    $database,
    `sessions/${props.uid}/${props.sessionId}/requests`,
  )
  unsubscribe = onValue(requestsRef, (snapshot) => {
    const data = snapshot.val()
    if (data) {
      requests.value = Object.entries(data).map(([id, value]) => ({
        id,
        ...(value as object),
      }))
    }
    else {
      requests.value = []
    }
    loading.value = false
  })
})

onUnmounted(() => {
  if (unsubscribe)
    unsubscribe()
})
</script>

<template>
  <article
    class="bg-[#101113] border border-gray-600 rounded-2xl p-8 min-w-230 max-h-120 overflow-auto relative"
  >
    <button
      cursor-pointer
      absolute
      top-5
      right-5
      z-0
      op-60
      text-gray-400
      hover:text-white
      @click="emit('close')"
    >
      <img
        src="/shared/exit.svg"
        w-6
        h-6
        quality="50"
        loading="lazy"
        class="bg-[#141517]"
      >
    </button>

    <h2 class="text-white text-2xl mb-4">
      Заявки на сессию
    </h2>
    <div v-if="loading" class="text-gray-400">
      Загрузка...
    </div>
    <div v-else-if="requests.length === 0" class="text-gray-400">
      Пока нет заявок
    </div>
    <table v-else class="w-full">
      <thead text-white>
        <tr class="border-b border-gray-600">
          <th class="text-left py-2">
            ФИО
          </th>
          <th class="text-left py-2">
            Группа
          </th>
          <th class="text-left py-2">
            Комментарий
          </th>
          <th class="text-left py-2">
            Дата
          </th>
        </tr>
      </thead>
      <tbody text-gray>
        <tr
          v-for="req in requests"
          :key="req.id"
          class="border-b border-gray-700"
        >
          <td class="py-2" overflow-hidden w-50 h-20 content-start text-ellipsis>
            {{ req.full_name }}
          </td>
          <td class="py-2" overflow-hidden text-ellipsis h-20 w-50 content-start>
            {{ req.group }}
          </td>
          <td class="py-2" overflow-hidden text-ellipsis h-20 w-50 content-start>
            {{ req.comment }}
          </td>
          <td class="py-2" overflow-hidden text-ellipsis h-20 w-50 content-start>
            {{ new Date(req.dispatchDate).toLocaleString() }}
          </td>
        </tr>
      </tbody>
    </table>
  </article>
</template>

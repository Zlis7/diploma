<script setup lang="ts">
import { ref as dbRef, onValue } from 'firebase/database'

const props = defineProps<{
  uid: string
  sessionId: string
}>()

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
    } else {
      requests.value = []
    }
    loading.value = false
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})
</script>

<template>
  <div
    class="bg-[#101113] border border-gray-600 rounded-2xl p-6 overflow-auto max-h-96"
  >
    <div v-if="loading" class="text-gray-400">Загрузка...</div>
    <div v-else-if="requests.length === 0" class="text-gray-400">
      Пока нет заявок
    </div>
    <table v-else class="w-full">
      <thead class="text-white">
        <tr class="border-b border-gray-600">
          <th class="text-left py-2">ФИО</th>
          <th class="text-left py-2">Группа</th>
          <th class="text-left py-2">Комментарий</th>
          <th class="text-left py-2">Дата</th>
        </tr>
      </thead>
      <tbody class="text-gray-300">
        <tr
          v-for="req in requests"
          :key="req.id"
          class="border-b border-gray-700"
        >
          <td class="py-2">{{ req.full_name }}</td>
          <td class="py-2">{{ req.group }}</td>
          <td class="py-2">{{ req.comment }}</td>
          <td class="py-2">
            {{ new Date(req.dispatchDate).toLocaleString() }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>


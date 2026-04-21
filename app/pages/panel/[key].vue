<script setup lang="ts">
import { ref, computed } from 'vue'
import { get, ref as dbRef, update } from 'firebase/database'

definePageMeta({ ssr: false })

const route = useRoute()
const { $database } = useNuxtApp()
const { user } = useAuth()

const panelKey = route.params.key as string
const session = ref<any>(null)
const loading = ref(true)
const error = ref<string | null>(null)

const editableName = ref('')
const editableDescription = ref('')

const currentUser = computed(() => ({
  uid: user.value?.uid,
  displayName: user.value?.displayName || 'Участник',
  email: user.value?.email,
}))

const isOwner = computed(() => user.value?.uid === session.value?.uid)
const isExpired = computed(() => session.value?.dateLimit <= Date.now())

onMounted(async () => {
  try {
    const panelIndexRef = dbRef($database, `panelKeys/${panelKey}`)
    const indexSnap = await get(panelIndexRef)
    const indexData = indexSnap.val()

    if (!indexData) {
      error.value = 'Сессия не найдена'
      return
    }

    const { uid: sessionUid, sessionId } = indexData
    const sessionRef = dbRef($database, `sessions/${sessionUid}/${sessionId}`)
    const sessionSnap = await get(sessionRef)
    const sessionData = sessionSnap.val()

    if (!sessionData) {
      error.value = 'Сессия не найдена'
      return
    }

    // Проверка доступа для гостя
    if (!user.value?.uid) {
      // Если не авторизован – можно смотреть только активные сессии
      if (sessionData.dateLimit <= Date.now()) {
        error.value = 'Сессия завершена и доступна только создателю'
        return
      }
    } else {
      const isOwnerCheck = user.value.uid === sessionUid
      const expired = sessionData.dateLimit <= Date.now()
      // Гость не может смотреть истекшую сессию
      if (!isOwnerCheck && expired) {
        error.value = 'Сессия завершена и доступна только создателю'
        return
      }
    }

    session.value = {
      ...sessionData,
      uid: sessionUid,
      id: sessionId,
    }
    editableName.value = sessionData.name
    editableDescription.value = sessionData.description || ''
  } catch (e) {
    console.error(e)
    error.value = 'Ошибка загрузки сессии'
  } finally {
    loading.value = false
  }
})

async function saveSessionMeta() {
  if (!isOwner.value || !session.value || isExpired.value) return

  try {
    const updates = {
      name: editableName.value,
      description: editableDescription.value,
    }
    await update(
      dbRef($database, `sessions/${session.value.uid}/${session.value.id}`),
      updates,
    )
    session.value.name = editableName.value
    session.value.description = editableDescription.value
  } catch (e) {
    console.error('Ошибка сохранения', e)
  }
}
</script>

<template>
  <article class="p-6 max-w-7xl mx-auto">
    <div v-if="loading" class="text-black dark:text-white">Загрузка...</div>

    <div v-else-if="error" class="text-red-400 text-xl p-10">
      {{ error }}
    </div>

    <div v-else>
      <!-- Баннер о завершении сессии -->
      <div
        v-if="isExpired"
        class="bg-yellow-600/20 border border-yellow-600 rounded-lg p-4 mb-6"
      >
        <p class="text-yellow-700">
          Данная сессия завершена.
          <span v-if="isOwner">Просмотр доступен только в режиме чтения.</span>
        </p>
      </div>

      <!-- Заголовок и описание -->
      <section class="mb-6">
        <!-- Редактирование только для создателя и только если сессия активна -->
        <input
          v-if="isOwner && !isExpired"
          v-model="editableName"
          class="text-3xl font-bold bg-transparent text-black dark:text-white border-b border-gray-600 w-full mb-2 focus:outline-none focus:border-blue-500"
          @blur="saveSessionMeta"
        />
        <h1 v-else class="text-3xl font-bold text-black dark:text-white">
          {{ session.name }}
        </h1>

        <textarea
          v-if="isOwner && !isExpired"
          v-model="editableDescription"
          class="w-full bg-transparent text-black dark:text-gray-300 border border-gray-600 rounded p-2 mt-2 focus:outline-none focus:border-blue-500"
          placeholder="Описание сессии"
          rows="2"
          @blur="saveSessionMeta"
        />
        <p v-else class="text-black dark:text-gray-300 mt-2">
          {{ session.description || 'Нет описания' }}
        </p>
      </section>

      <!-- Таблица заявок (только создатель) -->
      <section v-if="isOwner" class="mb-8">
        <h2 class="text-xl text-white mb-3">Заявки на сессию</h2>
        <LazySessionRequestsTable :uid="session.uid" :session-id="session.id" />
      </section>

      <section>
        <h2 class="text-xl text-white mb-3">Чат сессии</h2>
        <LazySessionChat
          :uid="session.uid"
          :session-id="session.id"
          :current-user="currentUser"
          :disabled="isExpired"
        />
      </section>
    </div>
  </article>
</template>

<script setup lang="ts">
import * as yup from 'yup'

definePageMeta({ ssr: false })

const route = useRoute()
const router = useRouter()
const { getSessionByInvitationId, addRequest } = useSessionInvitation()

const invitationId = route.params.id as string
const session = ref<any>(null)
const loading = ref(true)
const alreadySubmitted = ref(false)
const panelKey = ref<string | null>(null)

onMounted(() => {
  const submitted = localStorage.getItem(`submitted_${invitationId}`)
  if (submitted) {
    alreadySubmitted.value = true
  }
})

try {
  const sessionData = await getSessionByInvitationId(invitationId)
  if (!sessionData) throw new Error('Сессия не найдена')

  const now = Date.now()
  if (sessionData.dateLimit <= now) {
    alert('Время сессии истекло')
    throw new Error('Сессия истекла')
  }

  session.value = sessionData
  panelKey.value = sessionData.panelKey
} catch (error) {
  console.error(error)
} finally {
  loading.value = false
}

const schema = yup.object({
  full_name: yup.string().required().min(8).max(30),
  group: yup.string().required().min(3).max(6),
  comment: yup.string().required().min(8).max(20),
})

async function submit(values: any) {
  if (alreadySubmitted.value) return

  try {
    await addRequest(session.value.uid, session.value.id, values)
    localStorage.setItem(`submitted_${invitationId}`, 'true')
    // Сохраняем флаг участия для доступа к панели без авторизации
    localStorage.setItem(`participated_${panelKey.value}`, 'true')
    alreadySubmitted.value = true
    goToPanel()
  } catch (error) {
    console.error(error)
    alert('Ошибка при отправке заявки')
  }
}

function goToPanel() {
  if (panelKey.value) {
    router.push(`/panel/${panelKey.value}`)
  }
}
</script>

<template>
  <article class="w-full flex justify-center items-start mb-20">
    <div v-if="loading">Загрузка...</div>

    <div v-else-if="alreadySubmitted" class="w-150 h-120 pt-20 flex flex-col">
      <h2 class="text-black dark:text-white text-start text-3xl pb-5">
        Вы уже отправили заявку
      </h2>
      <p class="text-gray dark:text-gray">
        Спасибо! Ваша заявка уже зарегистрирована.
      </p>
      <button
        class="mt-6 bg-blue-600 text-white p-3 rounded-lg"
        @click="goToPanel"
      >
        Перейти к панели сессии
      </button>
    </div>

    <div v-else class="w-150 h-120 pt-20 flex flex-col">
      <h2 class="text-black dark:text-white text-start text-3xl pb-5">
        Заявка на группу <span class="text-cyan">{{ session?.name }}</span>
      </h2>

      <LazyVeeForm
        class="relative h-106 pb-20"
        :validation-schema="schema"
        @submit="submit"
      >
         <div class="flex flex-col gap-1">
          <div class="relative flex flex-col gap-1 pb-6">
            <label
              class="text-black dark:text-gray text-size-lg"
              for="full_name"
            >
              ФИО
            </label>
            <VeeField
              class="p-1 border-1 dark:border-white rounded-md text-black dark:text-white"
              name="full_name"
            />
            <VeeErrorMessage
              class="absolute bottom-0 text-red-400"
              name="full_name"
            />
          </div>

          <div class="relative flex flex-col gap-1 pb-6">
            <label class="text-black dark:text-gray text-size-lg" for="group">
              Группа
            </label>
            <VeeField
              class="p-1 border-1 dark:border-white rounded-md text-black dark:text-white"
              name="group"
            />
            <VeeErrorMessage
              class="absolute bottom-0 text-red-400"
              name="group"
            />
          </div>

          <div class="relative flex flex-col gap-1 pb-6">
            <label class="text-black dark:text-gray text-size-lg" for="comment">
              Комментарий
            </label>
            <VeeField
              class="text-black dark:text-white p-1 border-1 dark:border-white rounded-md"
              name="comment"
            />
            <VeeErrorMessage
              class="absolute bottom-0 text-red-400"
              name="comment"
            />
          </div>
        </div>

        <div class="absolute bottom-0 flex items-center justify-between w-full">
          <button
            class="bg-[#25262B] text-white w-40 p-2 rounded text-size-lg cursor-pointer"
            type="submit"
          >
            Подать заявку
          </button>
        </div>
      </LazyVeeForm>
    </div>
  </article>
</template>


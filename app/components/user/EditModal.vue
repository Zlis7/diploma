<script setup lang="ts">
import {
  getAuth,
  updateEmail,
  updatePassword,
  updateProfile,
} from 'firebase/auth'
import * as yup from 'yup'

const props = defineProps<{
  user: any
  profile: any
}>()

const emit = defineEmits(['exitForm'])

const { updateSettings } = useUserProfile(
  computed(() => props.user?.uid || null),
)

const schema = yup.object({
  username: yup.string().required().min(4).max(30),
  email: yup.string().required().email(),
  timeSession: yup.number().required().min(1).max(10),
  qrCodeLifetime: yup.number().required().min(1).max(10),
  extensionSession: yup.number().required().min(1).max(10),
})

const initialValues = computed(() => ({
  username: props.user?.displayName || '',
  email: props.user?.email || '',
  timeSession: props.profile?.timeSession || 5,
  qrCodeLifetime: props.profile?.qrCodeLifetime || 5,
  extensionSession: props.profile?.extensionSession || 5,
}))

function exitForm() {
  emit('exitForm', true)
}

async function submit(values: any) {
  try {
    const promises = []
    if (values.username !== props.user?.displayName) {
      promises.push(updateProfile(props.user, { displayName: values.username }))
    }
    if (values.email !== props.user?.email) {
      promises.push(updateEmail(props.user, values.email))
    }
    await Promise.all(promises)

    await updateSettings({
      timeSession: values.timeSession,
      qrCodeLifetime: values.qrCodeLifetime,
      extensionSession: values.extensionSession,
    })

    exitForm()
  }
  catch (error: any) {
    alert(`Ошибка: ${error.message}`)
  }
}

// Логика смены пароля
async function resetPassword() {
  const newPassword = prompt('Введите новый пароль (минимум 8 символов):')
  if (!newPassword)
    return // отмена

  // Валидация
  if (newPassword.length < 8) {
    alert('Пароль должен содержать минимум 8 символов')
    return
  }

  // Подтверждение
  const confirmed = confirm('Вы уверены, что хотите изменить пароль?')
  if (!confirmed)
    return

  try {
    const auth = getAuth()
    const currentUser = auth.currentUser
    if (!currentUser)
      throw new Error('Пользователь не авторизован')

    await updatePassword(currentUser, newPassword)
    alert('Пароль успешно изменён')
  }
  catch (error: any) {
    // Обработка ошибок (например, требуется повторная аутентификация)
    if (error.code === 'auth/requires-recent-login') {
      alert(
        'Для смены пароля необходимо выполнить повторный вход. Пожалуйста, выйдите и войдите снова.',
      )
    }
    else {
      alert(`Ошибка при смене пароля: ${error.message}`)
    }
  }
}
</script>

<template>
  <article
    class="bg-[#101113] border border-gray-600 rounded-2xl w-120 h-187 p-10 relative z-5 overflow-hidden"
  >
    <h2 class="text-white text-start text-3xl pb-5">
      Редактировать профиль
    </h2>

    <article class="absolute top-5 right-5 z-0 op-60">
      <button class="cursor-pointer" @click="exitForm">
        <img
          src="/shared/exit.svg"
          class="w-6 h-6"
          quality="50"
          loading="lazy"
        >
      </button>
    </article>

    <LazyVeeForm
      class="relative h-155 pb-20"
      :validation-schema="schema"
      :initial-values="initialValues"
      @submit="submit"
    >
      <div class="flex flex-col gap-1">
        <div class="relative flex flex-col gap-1 pb-6">
          <label class="text-gray text-size-lg" for="username">Псевдоним</label>
          <VeeField
            class="p-1 border-1 border-white rounded-md text-white"
            name="username"
          />
          <VeeErrorMessage
            class="absolute bottom-0 text-red-400"
            name="username"
          />
        </div>

        <div class="relative flex flex-col gap-1 pb-6">
          <label class="text-gray text-size-lg" for="email">Почта</label>
          <VeeField
            class="p-1 border-1 border-white rounded-md text-white"
            name="email"
          />
          <VeeErrorMessage
            class="absolute bottom-0 text-red-400"
            name="email"
          />
        </div>

        <div class="relative flex flex-col gap-1 pb-6">
          <label class="text-gray text-size-lg" for="timeSession">
            Время одной сессии в минутах
          </label>
          <VeeField
            class="p-1 border-1 border-white rounded-md text-white"
            name="timeSession"
          />
          <VeeErrorMessage
            class="absolute bottom-0 text-red-400"
            name="timeSession"
          />
        </div>

        <div class="relative flex flex-col gap-1 pb-6">
          <label class="text-gray text-size-lg" for="qrCodeLifetime">
            Время жизни QR-кода в минутах
          </label>
          <VeeField
            class="p-1 border-1 border-white rounded-md text-white"
            name="qrCodeLifetime"
          />
          <VeeErrorMessage
            class="absolute bottom-0 text-red-400"
            name="qrCodeLifetime"
          />
        </div>

        <div class="relative flex flex-col gap-1 pb-6">
          <label class="text-gray text-size-lg" for="extensionSession">
            Продление сессии в минутах
          </label>
          <VeeField
            class="p-1 border-1 border-white rounded-md text-white"
            name="extensionSession"
          />
          <VeeErrorMessage
            class="absolute bottom-0 text-red-400"
            name="extensionSession"
          />
        </div>

        <div class="flex flex-col gap-1">
          <label class="text-gray-500 text-size-lg" for="password">Пароль</label>
          <VeeField
            class="text-gray-500 p-1 border-1 border-white rounded-md"
            disabled
            name="password"
            type="password"
            value="password"
          />
        </div>
      </div>

      <div class="absolute bottom-0 flex items-center justify-between w-full">
        <div class="flex gap-2">
          <p class="text-gray">
            Забыли пароль?
          </p>
          <button
            class="text-gray text-white cursor-pointer"
            type="button"
            @click="resetPassword"
          >
            Восстановить
          </button>
        </div>

        <button
          class="bg-[#25262B] text-white w-40 p-2 rounded text-size-lg cursor-pointer"
          type="submit"
        >
          Сохранить
        </button>
      </div>
    </LazyVeeForm>
  </article>
</template>

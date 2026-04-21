<script setup lang="ts">
import * as yup from 'yup'

const emit = defineEmits(['changeForm', 'success', 'close'])

const { login } = useAuth()

const schema = yup.object({
  email: yup.string().required().email(),
  password: yup.string().required().min(8),
})

function changeForm() {
  emit('changeForm', false)
}

async function submit(values: { email: string, password: string }) {
  const result = await login(values.email, values.password)
  if (result.success) {
    emit('success')
  } else {
    // eslint-disable-next-line no-alert
    alert(`Ошибка входа: ${result.error}`)
  }
}
</script>

<template>
  <article w-150 h-90 p-10>
    <h2 text-black dark:text-white text-start text-3xl pb-5>
      Войдите в ваш профиль
    </h2>

    <LazyVeeForm
      relative
      h-60
      pb-20
      :validation-schema="schema"
      @submit="submit"
    >
      <div flex flex-col gap-1>
        <div relative flex flex-col gap-1 pb-6>
          <label text-black dark:text-gray text-size-lg for="email">
            Почта
          </label>
          <VeeField
            p-1
            border-1
            dark:border-white
            rounded-md
            text-black
            dark:text-white
            name="email"
          />
          <VeeErrorMessage absolute bottom-0 text-red-400 name="email" />
        </div>

        <div flex flex-col gap-1>
          <label text-black dark:text-gray text-size-lg for="password">
            Пароль
          </label>
          <VeeField
            text-black
            dark:text-white
            p-1
            border-1
            dark:border-white
            rounded-md
            name="password"
            type="password"
          />
          <VeeErrorMessage text-red-400 name="password" />
        </div>
      </div>

      <div absolute bottom-0 flex items-center justify-between w-full>
        <div flex gap-2>
          <p text-black dark:text-gray>
            У вас нет аккаунта?
          </p>

          <button
            text-gray
            dark:text-white
            cursor-pointer
            type="button"
            @click="changeForm"
          >
            Зарегистироваться
          </button>
        </div>

        <button
          class="bg-[#25262B]"
          text-white
          w-40
          p-2
          rounded
          text-size-lg
          cursor-pointer
          type="submit"
        >
          Войти
        </button>
      </div>
    </LazyVeeForm>
  </article>
</template>


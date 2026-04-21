<script setup lang="ts">
import * as yup from 'yup'

const emit = defineEmits(['changeForm'])

const { register } = useAuth()
const router = useRouter()

const schema = yup.object({
  name: yup.string().required().min(8),
  email: yup.string().required().email(),
  password: yup.string().required().min(8),
  passwordConfirmation: yup
    .string()
    .required('Confirm your password')
    .oneOf([yup.ref('password')], 'Passwords do not match'),
})

function changeForm() {
  emit('changeForm', true)
}

async function submit(values: {
  name: string
  email: string
  password: string
}) {
  const result = await register(values.name, values.email, values.password)
  if (result.success) {
    router.push('/session')
  }
  else {
    // eslint-disable-next-line no-alert
    alert(`Ошибка регистрации: ${result.error}`)
  }
}
</script>

<template>
  <article w-150 h-140 p-10>
    <h2 text-black dark:text-white text-start text-3xl pb-5>
      Зарегистрироваться
    </h2>

    <LazyVeeForm
      relative
      h-106
      pb-20
      :validation-schema="schema"
      @submit="submit"
    >
      <div flex flex-col gap-1>
        <div relative flex flex-col gap-1 pb-6>
          <label text-black dark:text-gray text-size-lg for="name">
            Псевдоним
          </label>
          <VeeField
            p-1
            border-1
            dark:border-white
            rounded-md
            text-black
            dark:text-white
            name="name"
          />
          <VeeErrorMessage absolute bottom-0 text-red-400 name="name" />
        </div>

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

        <div relative flex flex-col gap-1 pb-6>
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
          <VeeErrorMessage absolute bottom-0 text-red-400 name="password" />
        </div>

        <div relative flex flex-col pb-6 gap-1>
          <label
            text-black
            dark:text-gray
            text-size-lg
            for="passwordConfirmation"
          >
            Повторите пароль
          </label>
          <VeeField
            text-black
            dark:text-white
            p-1
            border-1
            dark:border-white
            rounded-md
            name="passwordConfirmation"
            type="password"
          />
          <VeeErrorMessage
            absolute
            bottom-0
            text-red-400
            name="passwordConfirmation"
          />
        </div>
      </div>

      <div absolute bottom-0 flex items-center justify-between w-full>
        <div flex gap-2>
          <p text-black dark:text-gray>
            У вас уже есть аккаунт?
          </p>

          <button
            text-gray
            dark:text-white
            cursor-pointer
            type="button"
            @click="changeForm"
          >
            Создать аккаунт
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
          Регистрация
        </button>
      </div>
    </LazyVeeForm>
  </article>
</template>

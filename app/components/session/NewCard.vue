<script setup lang="ts">
import * as yup from 'yup'

const props = defineProps<{
  timeSession?: number
}>()

const emit = defineEmits(['exitForm', 'create'])

const schema = yup.object({
  nameSession: yup.string().required().min(5).max(30),
})

function exitForm() {
  emit('exitForm', false)
}

function submit(values: any) {
  emit('create', values.nameSession)
}
</script>

<template>
  <article
    class="border-black bg-[#101113] rounded-2xl w-130 h-80 p-10 relative z-5"
  >
    <h2 text-white text-start text-3xl pb-5>
      Новая сессия
    </h2>

    <article absolute top-5 right-5 z-0 op-60>
      <button cursor-pointer @click="exitForm">
        <img
          src="/shared/exit.svg"
          w-6
          h-6
          quality="50"
          loading="lazy"
          class="bg-[#25262B]"
        >
      </button>
    </article>

    <LazyVeeForm
      relative
      h-50
      pb-20
      :validation-schema="schema"
      @submit="submit"
    >
      <div flex flex-col gap-1>
        <div relative flex flex-col gap-1 pb-6>
          <label text-gray text-size-lg for="nameSession">
            Название
          </label>
          <VeeField
            p-1
            border-1
            border-white
            rounded-md
            text-white
            name="nameSession"
          />
          <VeeErrorMessage absolute bottom-0 text-red-400 name="nameSession" />
        </div>

        <div relative flex gap-15 pb-6>
          <div flex gap-2>
            <img
              src="/shared/alert.svg"
              w-6
              h-6
              quality="50"
              loading="lazy"
              class="bg-[#141517]"
            >
            <span text-lg text-white>
              Продолжительность {{ timeSession || 5 }} минут
            </span>
          </div>

          <NuxtLink
            to="/user"
            text-gray
            text-size-lg
            cursor-pointer
            type="button"
          >
            Изменить
          </NuxtLink>
        </div>

        <div absolute bottom-0 flex items-center justify-center w-full>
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
            Сохранить
          </button>
        </div>
      </div>
    </LazyVeeForm>
  </article>
</template>

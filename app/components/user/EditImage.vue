<script setup lang="ts">
import * as yup from 'yup'

const props = defineProps<{
  user: any
  profile: any
}>()

const emit = defineEmits(['exitForm'])

const { updateSettings } = useUserProfile(computed(() => props.user?.uid || null))

const schema = yup.object({
  imageName: yup.string().required().min(5).max(30),
  imageUrl: yup.string().required().url(),
})

const initialValues = computed(() => ({
  imageName: props.profile?.avatar?.name || '',
  imageUrl: props.profile?.avatar?.url || '',
}))

function exitForm() {
  emit('exitForm', false)
}

async function submit(values: any) {
  try {
    await updateSettings({
      avatar: {
        name: values.imageName,
        url: values.imageUrl,
      },
    })
    exitForm()
  }
  catch (error: any) {
    alert(`Ошибка: ${error.message}`)
  }
}
</script>

<template>
  <article
    class="bg-[#101113]"
    border
    border-gray-600
    rounded-2xl
    w-120
    h-90
    p-10
    relative
    z-5
  >
    <h2 text-white text-start text-3xl pb-5>
      Редактировать фото
    </h2>

    <article absolute top-5 right-5 z-0 op-60>
      <button cursor-pointer @click="exitForm">
        <img src="/shared/exit.svg" w-6 h-6 quality="50" loading="lazy">
      </button>
    </article>

    <LazyVeeForm
      relative
      h-60
      pb-20
      :validation-schema="schema"
      :initial-values="initialValues"
      @submit="submit"
    >
      <div flex flex-col gap-1>
        <div relative flex flex-col gap-1 pb-6>
          <label text-gray text-size-lg for="imageName">Название фото</label>
          <VeeField
            p-1
            border-1
            border-white
            rounded-md
            text-white
            name="imageName"
          />
          <VeeErrorMessage absolute bottom-0 text-red-400 name="imageName" />
        </div>

        <div relative flex flex-col gap-1 pb-6>
          <label text-gray text-size-lg for="imageUrl">Адрес фото в сети</label>
          <VeeField
            p-1
            border-1
            border-white
            rounded-md
            text-white
            name="imageUrl"
          />
          <VeeErrorMessage absolute bottom-0 text-red-400 name="imageUrl" />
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

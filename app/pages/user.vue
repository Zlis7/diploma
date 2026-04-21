<script setup lang="ts">
definePageMeta({ ssr: false })

const { user } = useAuth()
const uid = computed(() => user.value?.uid || null)

// Задачи пользователя
const { tasks } = useTasks(uid)

// Профиль (настройки) пользователя
const { profile } = useUserProfile(uid)

// URL аватара (из профиля или по умолчанию)
const avatarUrl = computed(() => {
  return profile.value?.avatar?.url || 'user/user-icon.svg'
})

// Поиск по задачам
const searchQuery = ref('')
const filteredTasks = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  if (!query)
    return tasks.value
  return tasks.value.filter(
    task =>
      task.title?.toLowerCase().includes(query)
      || task.content?.toLowerCase().includes(query),
  )
})

// Модальные окна
const isShowEditModal = ref(false)
const isShowImageModal = ref(false)

function changeShowEditModal() {
  isShowEditModal.value = !isShowEditModal.value
}

function changeShowImageModal() {
  isShowImageModal.value = !isShowImageModal.value
}

function exitForm(isEditModal: boolean) {
  if (isEditModal) {
    isShowEditModal.value = false
  }
  else {
    isShowImageModal.value = false
  }
}
</script>

<template>
  <article>
    <h1 class="hidden absolute">
      Страница профиля
    </h1>

    <article class="relative z-1 h-100vh overflow-hidden">
      <h1 class="hidden absolute">
        Профиль
      </h1>

      <section class="flex items-center gap-5 pt-5">
        <h1 class="hidden absolute">
          Данные профиля
        </h1>
        <img :src="avatarUrl" class="w-30 h-30" quality="50" loading="lazy">
        <section>
          <h2 class="text-black dark:text-white text-2xl text-start">
            {{ user?.displayName || 'Пользователь' }}
          </h2>
          <p class="text-black dark:text-gray text-xl text-start">
            {{ user?.email }}
          </p>
        </section>
      </section>

      <section class="flex flex-col justify-center items-center">
        <h1 class="hidden absolute">
          Задачи профиля
        </h1>

        <section class="flex flex-col justify-center items-center w-130">
          <h1 class="hidden absolute">
            Управление профилем
          </h1>

          <div class="flex gap-5">
            <button
              class="bg-[#25262B] text-white w-40 p-2 rounded text-size-lg cursor-pointer"
              type="submit"
              @click="changeShowEditModal"
            >
              Редактировать
            </button>

            <button
              class="bg-[#25262B] text-white w-50 p-2 rounded text-size-lg cursor-pointer"
              type="submit"
              @click="changeShowImageModal"
            >
              Изменить аватар
            </button>
          </div>

          <section class="my-10 text-center">
            <h1 class="text-black dark:text-gray text-xl mb-5">
              Ваши задачи
            </h1>

            <input
              v-model="searchQuery"
              class="p-2 w-full border-1 dark:border-gray rounded-md text-black dark:text-white"
              type="text"
              placeholder="Поиск по задачам..."
            >

            <div v-if="tasks.length > 0" class="h-120 overflow-scroll">
              <LazyUserTaskbar :tasks="filteredTasks" />
            </div>

            <p v-else class="text-gray-500 text-xl mt-7">
              У вас нет никаких задач
            </p>
          </section>
        </section>
      </section>
    </article>

    <section v-if="isShowEditModal" class="absolute top-65 left-40">
      <LazyUserEditModal
        :user="user"
        :profile="profile"
        @exit-form="exitForm"
      />
    </section>

    <section v-if="isShowImageModal" class="absolute top-65 right-40">
      <LazyUserEditImage
        :user="user"
        :profile="profile"
        @exit-form="exitForm"
      />
    </section>

    <article class="absolute top-15 left-0 z-0 op-60">
      <img
        src="/user/gradient-user.svg"
        class="w-300 h-100vh"
        quality="50"
        loading="lazy"
      >
    </article>
  </article>
</template>

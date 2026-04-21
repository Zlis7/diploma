<script setup lang="ts">
import { useSortable } from '@vueuse/integrations/useSortable'
import { nextTick } from 'vue'

definePageMeta({ ssr: false })

const { user } = useAuth()
const uid = computed(() => user.value?.uid || null)
const { tasks, loading, addTask, updateTask, deleteTask, updateOrder }
  = useTasks(uid)

// Поисковый запрос
const searchQuery = ref('')

// Отфильтрованные задачи (регистронезависимый поиск по title и content)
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

// Отключаем перетаскивание при активном поиске
const isDragDisabled = computed(() => searchQuery.value.trim() !== '')

const sortableList = ref<HTMLElement | null>(null)

useSortable(sortableList, tasks, {
  animation: 50,
  draggable: '.list-item',
  filter: '[data-no-drag]',
  onEnd: async () => {
    await nextTick()
    const newOrder = tasks.value.map(t => t.id)
    updateOrder(newOrder)
  },
} as any)

function handleTaskUpdate(
  taskId: string,
  data: { title?: string, content?: string },
) {
  updateTask(taskId, data)
}

function handleTaskDelete(taskId: string) {
  deleteTask(taskId)
}
</script>

<template>
  <article>
    <h1 class="hidden absolute">
      Страница задач пользователя
    </h1>

    <section class="relative z-1 mb-20   flex flex-col">
      <div class="flex justify-between items-center px-1">
        <h1 class="text-black dark:text-white text-5xl my-15">
          Задачи ({{ tasks.length }})
        </h1>

        <input
          v-model="searchQuery"
          class="p-2 w-100 h-10 border-1 dark:border-gray rounded-md text-black dark:text-white"
          type="text"
          placeholder="Поиск по задачам..."
        >
      </div>

      <section class="flex-1 overflow-hidden">
        <h1 class="hidden absolute">
          Список задач
        </h1>

        <ul
          ref="sortableList"
          class="hide-scrollbar grid justify-start gap-4 overflow-y-auto max-h-full p-4"
          grid-cols="[repeat(auto-fill,30rem)]"
        >
          <li
            v-for="item in filteredTasks"
            :key="item.id"
            class="list-item"
            :data-no-drag="isDragDisabled || null"
          >
            <LazyTasksCard
              :id="item.id"
              :cursor-move="!isDragDisabled"
              :title="item.title"
              :description="item.content"
              :is-show-permanent-img="true"
              :border-hex-color="item.color"
              :is-edit="true"
              @update="(data) => handleTaskUpdate(item.id, data)"
              @delete="() => handleTaskDelete(item.id)"
            />
          </li>

          <li class="data-no-drag">
            <LazyTasksCard
              title="+ Создать задачу"
              description=""
              :is-show-permanent-img="false"
              :is-edit="false"
              @click="addTask"
            />
          </li>
        </ul>
      </section>
    </section>
  </article>
</template>

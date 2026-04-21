<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  id: String, // добавляем id задачи
  title: String,
  description: String,
  isShowPermanentImg: Boolean,
  borderHexColor: String,
  isEdit: Boolean,
})

const emit = defineEmits(['update', 'delete'])

const titleRef = ref<HTMLElement | null>(null)
const descriptionRef = ref<HTMLElement | null>(null)

const editableTitle = ref(props.title || '')
const editableDescription = ref(props.description || '')

watch(
  () => props.title,
  (newVal) => {
    editableTitle.value = newVal || ''
    if (titleRef.value && titleRef.value.innerText !== newVal) {
      titleRef.value.innerText = newVal || ''
    }
  },
)

watch(
  () => props.description,
  (newVal) => {
    editableDescription.value = newVal || ''
    if (descriptionRef.value && descriptionRef.value.innerText !== newVal) {
      descriptionRef.value.innerText = newVal || ''
    }
  },
)

onMounted(() => {
  if (titleRef.value)
    titleRef.value.innerText = props.title || ''
  if (descriptionRef.value)
    descriptionRef.value.innerText = props.description || ''
})

let saveTimer: ReturnType<typeof setTimeout> | null = null

function debouncedSave() {
  if (saveTimer)
    clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    emit('update', {
      title: editableTitle.value,
      content: editableDescription.value,
    })
    saveTimer = null
  }, 2000)
}

watch(
  [editableTitle, editableDescription],
  () => {
    if (props.isEdit) {
      debouncedSave()
    }
  },
  { deep: true },
)

onUnmounted(() => {
  if (saveTimer)
    clearTimeout(saveTimer)
})

function onTitleInput(e: Event) {
  const newText = (e.target as HTMLElement).innerText
  editableTitle.value = newText
}

function onDescriptionInput(e: Event) {
  const newText = (e.target as HTMLElement).innerText
  editableDescription.value = newText
}

const isHovered = ref(false)

function handleDelete() {
  const message = `Удалить задачу "${props.title}"?`
  if (confirm(message)) {
    emit('delete')
  }
}

const borderRgb = computed(() => {
  if (!props.borderHexColor)
    return '52, 58, 64'
  let hex = props.borderHexColor.replace('#', '')
  if (hex.length === 3) {
    hex = hex
      .split('')
      .map(c => c + c)
      .join('')
  }
  const r = Number.parseInt(hex.substring(0, 2), 16)
  const g = Number.parseInt(hex.substring(2, 4), 16)
  const b = Number.parseInt(hex.substring(4, 6), 16)
  return `${r}, ${g}, ${b}`
})
</script>

<template>
  <article
    class="cursor-pointer border-gradient w-120 h-100 p-8 py-12 rounded-5xl flex flex-col gap-4 justify-center relative"
    :style="{ '--border-color-rgb': borderRgb }"
    @mouseenter="isHovered = true"
    @mouseleave="isHovered = false"
  >
    <h1
      ref="titleRef"
      class="direction-rtl text-2xl wrap-anywhere outline-none border-gray-800 text-center select-text text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
      :class="{ 'border-b-1': props.isEdit }"
      :contenteditable="isEdit"
      @input="onTitleInput"
      @keydown.enter.prevent
    />

    <section class="hide-scrollbar overflow-y-auto select-text">
      <p
        ref="descriptionRef"
        :contenteditable="isEdit"
        class="direction-rtl text-black dark:text-gray text-center  border-gray-800 text-xl wrap-anywhere select-text outline-none focus:outline-none focus:ring-2 focus:ring-blue-400 rounded px-1"
        :class="{ 'border-b-1': props.isEdit }"
        @input="onDescriptionInput"
        @keydown.enter.prevent
      />
    </section>

    <article
      v-if="isShowPermanentImg && isHovered"
      class="absolute top-4 right-4 z-0 op-60 cursor-pointer"
      @click.stop="handleDelete"
    >
      <img src="/shared/exit.svg" class="w-6 h-6 " quality="50" loading="lazy">
    </article>
  </article>
</template>

<style scoped>
[contenteditable='true']:focus {
  cursor: text;
}
</style>

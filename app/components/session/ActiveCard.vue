
<script setup lang="ts">
import { nextTick } from 'vue'

const props = withDefaults(
  defineProps<{
    id: string
    title: string
    url: string
    panelKey: string
    extensionSession?: number
  }>(),
  {
    extensionSession: 5,
  },
)

const emit = defineEmits(['openQRCode', 'complete', 'extend', 'openPanel'])

const isCompleting = ref(false)
const isExtending = ref(false)

function openQRCode() {
  emit('openQRCode', { name: props.title, url: props.url })
}

function openPanel() {
  emit('openPanel', props.panelKey)
}

async function handleComplete() {
  isCompleting.value = true
  await nextTick()
  const confirmed = confirm(`Завершить сессию "${props.title}"?`)
  if (confirmed) {
    emit('complete', props.id)
  }
  isCompleting.value = false
}

async function handleExtend() {
  isExtending.value = true
  await nextTick()
  const confirmed = confirm(
    `Продлить сессию "${props.title}" на ${props.extensionSession} минут?`,
  )
  if (confirmed) {
    emit('extend', props.id)
  }
  isExtending.value = false
}
</script>

<template>
  <article class="rounded-lg bg-[#141517] overflow-hidden border border-[#141517]">
    <h1 class="hidden absolute">
      Задача {{ title }}
    </h1>
    <details>
      <summary
        class="flex items-center justify-between p-5 font-semibold text-white cursor-pointer select-none list-none transition-colors"
      >
        <span class="w-60 overflow-hidden text-ellipsis">{{ title }}</span>
      </summary>
      <section
        class="bg-[#141517] flex flex-col rounded pt-2 p-5 gap-5 text-gray animate-fade-in overflow-auto"
      >
        <button
          class="bg-[#25262B] border border-black text-white p-4 text-xl text-start cursor-pointer rounded-xl"
          @click="openQRCode"
        >
          Открыть QR-код
        </button>
        <button
          class="bg-[#25262B] border border-black text-white p-4 text-xl text-start cursor-pointer rounded-xl"
          @click="openPanel"
        >
          Открыть панель
        </button>

        <button
          class="text-start content-center flex gap-3 cursor-pointer"
          @click="handleExtend"
        >
          <img
            src="/shared/exit.svg"
            class="w-6 h-6 bg-[#141517] rotate-45"
            quality="50"
            loading="lazy"
          />
          <span class="text-xl text-white">Продлить время</span>
        </button>

        <button
          class="text-start content-center flex gap-3 cursor-pointer"
          @click="handleComplete"
        >
          <img
            class="w-6 h-6 bg-[#141517]"
            src="/shared/exit.svg"
            quality="50"
            loading="lazy"
          />
          <span class="text-xl text-white">Завершить сессию</span>
        </button>
      </section>
    </details>
  </article>
</template>


<style scoped>
details > summary {
  list-style: none;
}
details > summary::-webkit-details-marker {
  display: none;
}
details > summary::marker {
  display: none;
  content: '';
}
details > summary::after {
  content: '+';
  font-size: 1rem;
}
details[open] > summary::after {
  content: '-';
  font-size: 1rem;
}
</style>
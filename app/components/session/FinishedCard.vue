<script setup lang="ts">
import { nextTick } from 'vue'

const props = defineProps<{
  id: string
  title: string
  panelKey: string
}>()

const emit = defineEmits(['delete', 'openPanel'])

const isConfirming = ref(false)

async function handleDelete() {
  isConfirming.value = true
  await nextTick()
  const confirmed = confirm(`Удалить завершённую сессию "${props.title}"?`)
  if (confirmed) {
    emit('delete', props.id)
  }
  isConfirming.value = false
}

function openPanel() {
  emit('openPanel', props.panelKey)
}
</script>


<template>
  <article class="rounded-lg border border-dark bg-[#141517]">
    <h1 class="hidden absolute">Законченная задача {{ title }}</h1>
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
          @click="openPanel"
        >
          Открыть результаты
        </button>

        <button
          class="text-start content-center flex gap-3 cursor-pointer"
          @click="handleDelete"
        >
          <img
            src="/shared/exit.svg"
            class="w-6 h-6 bg-[#141517]"
            quality="50"
            loading="lazy"
          />
          <span class="text-xl text-white">Удалить сессию</span>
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
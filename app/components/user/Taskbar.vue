<script setup lang="ts">
defineProps<{ tasks: Array<{ id: string, title: string, content: string }> }>()
</script>

<template>
  <article
    class="hide-scrollbar h-180 overflow-y-auto mt-4 w-120 flex justify-center"
  >
    <ul>
      <li v-for="item in tasks" :key="item.id" class="list-none w-120">
        <details>
          <summary
            class="flex items-center justify-between p-5 font-semibold dark:text-gray cursor-pointer select-none list-none transition-colors"
          >
            {{ item.title }}
          </summary>
          <div
            class="bg-[#25262B] op-70 rounded p-5 text-start text-gray animate-fade-in overflow-auto wrap-anywhere"
          >
            <p>{{ item.content }}</p>
          </div>
        </details>
      </li>
    </ul>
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

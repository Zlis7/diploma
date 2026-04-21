<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{ error: NuxtError }>()
</script>

<template>
  <NuxtLayout>
    <article
      class="flex relative justify-center flex-col items-center h-100vh gap-5 z-1"
    >
      <h1 class="text-black dark:text-white text-size-6xl text-center">
        Извините! Страница не найдена.
      </h1>

      <section class="flex flex-col gap-10 justify-center items-center">
        <h2 class="text-black dark:text-gray text-center">
          Перейдите на главную страницу или воспользуйтесь поиском, чтобы найти
          то, что вы ищете.
        </h2>
        <span class="text-black dark:text-white bg-cyan border-rounded p-2">
          <NuxtLink to="/"> Вернуться на главную страницу </NuxtLink>
        </span>
      </section>
    </article>

    <article class="absolute top-15 right-0 z-0">
      <img
        src="/error/gradient-error.svg"
        sizes="70vw"
        quality="50"
        loading="lazy"
      >
    </article>
  </NuxtLayout>
</template>

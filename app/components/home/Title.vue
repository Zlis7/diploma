<template>
  <article class="h-150 flex flex-col justify-center gap-3 relative">
    <div class="z-10">
      <h1 class="text-black dark:text-white text-size-xl text-center mt-30">
        Сервис по управлению посещаемости учащихся
      </h1>

      <section class="flex flex-col gap-7">
        <h2 class="text-black dark:text-white text-size-5xl text-center">
          Автоматизация процесса учета
        </h2>
        <section class="flex flex-col items-center gap-7">
          <span class="text-black dark:text-gray text-center">
            Отмечайте учащихся быстро, не тратя не минуты академических часов.
          </span>

          <div
            class="text-black dark:text-white bg-cyan border-rounded p-2 cursor-pointer"
          >
            <NuxtLink to="/auth">
              Начать сессию
            </NuxtLink>
          </div>
        </section>
      </section>
    </div>

    <section class="absolute right-0 top-15 h-150 z-0">
      <img
        src="/home/gradient-home-1.svg"
        width="760"
        class="h-full"
        quality="50"
        loading="lazy"
      >
    </section>

    <section class="absolute left-0 top-15 h-150 z-0">
      <img
        src="/home/gradient-home-2.svg"
        class="h-full"
        width="810"
        quality="50"
        loading="lazy"
      >
    </section>
  </article>
</template>

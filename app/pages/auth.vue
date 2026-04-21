<script setup lang="ts">
const isLogin = ref(true)

function changeForm(isChangeLogin: boolean) {
  isLogin.value = isChangeLogin
}
</script>

<template>
  <article>
    <h1 class="hidden absolute">
      Страница авторизации
    </h1>

    <article
      class="flex relative justify-center flex-col items-center h-100vh z-1"
    >
      <LazySharedCard
        label="Управление посещаемости учащихся"
        title="Все, что вам нужно, в одном месте"
        description="Управляйте своими досками с помощью Drag-n-Drop, создавайте дополнительные доски и задачи."
        :is-reverse="false"
      >
        <LazyAuthLogin v-if="isLogin" @change-form="changeForm" />
        <LazyAuthRegister v-else @change-form="changeForm" />
      </LazySharedCard>
    </article>

    <article class="absolute top-15 right-0 z-0 op-60">
      <img
        src="/auth/gradient-auth.svg"
        class="w-120 h-100vh"
        quality="50"
        loading="lazy"
      >
    </article>
  </article>
</template>

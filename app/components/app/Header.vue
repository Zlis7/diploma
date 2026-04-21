<script setup lang="ts">
const { user, logout } = useAuth()
const router = useRouter()

async function handleLogout() {
  await logout()
  router.push('/auth')
}
</script>

<template>
  <header h-15 items-center flex justify-between>
    <article>
      <NuxtLink to="/" flex flex-row-reverse gap-5 items-center>
        <h1 text-black dark:text-white text-xl>
          Система учета посещаемости
        </h1>
        <section>
          <img src="/header/logo.svg" width="28px" height="28px">
        </section>
      </NuxtLink>
    </article>

    <article>
      <nav>
        <ul flex gap-5>
          <!-- Ссылки, доступные только авторизованным пользователям -->
          <li v-if="user" text-black dark:text-gray>
            <NuxtLink to="/session">
              Сессии
            </NuxtLink>
          </li>
          <li v-if="user" text-black dark:text-gray>
            <NuxtLink to="/tasks">
              Задачи
            </NuxtLink>
          </li>
          <li v-if="user" text-black dark:text-gray>
            <NuxtLink to="/user">
              Профиль
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </article>

    <article>
      <span text-black dark:text-white>
        <template v-if="user">
          <button type="button" cursor-pointer @click="handleLogout">Выйти из профиля</button>
        </template>
        <template v-else>
          <NuxtLink to="/auth" cursor-pointer>Войти в аккаунт</NuxtLink>
        </template>
      </span>
    </article>
  </header>
</template>

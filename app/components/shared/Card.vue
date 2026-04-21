<script setup lang="ts">
defineProps({
  label: String,
  title: String,
  description: String,
  isReverse: Boolean,
})
</script>

<template>
  <article
    :class="{ 'flex-row-reverse': isReverse }"
    flex
    items-center
    justify-between
    gap-15
    max-w-500
  >
    <div w-170>
      <div flex flex-col-reverse gap-5>
        <h1 text-black dark:text-white text-size-5xl text-left>
          {{ title }}
        </h1>

        <section flex items-center gap-3>
          <img
            src="/home/check.svg"
            height="40"
            width="40"
            quality="50"
            loading="lazy"
          >
          <strong text-black dark:text-white text-size-2xl text-left>
            {{ label }}
          </strong>
        </section>
      </div>

      <section mt-5>
        <p text-black dark:text-gray text-left text-size-xl>
          {{ description }}
        </p>
      </section>
    </div>

    <section border-gradient-light dark:border-gradient-dark>
      <slot />
    </section>
  </article>
</template>

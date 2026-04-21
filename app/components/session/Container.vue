<script setup lang="ts">
defineProps({ title: String, description: String })
</script>

<template>
  <article>
    <h1 class="text-black dark:text-white text-5xl mt-15 mb-7">
      {{ title }}
    </h1>
    <p class="text-black dark:text-gray text-xl">
      {{ description }}
    </p>

    <section ckass="mt-15">
      <slot />
    </section>
  </article>
</template>

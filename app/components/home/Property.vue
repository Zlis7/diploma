<script setup lang="ts">
defineProps({ srcImg: String, title: String, description: String })
</script>

<template>
  <article
    flex
    flex-col
    items-center
    gap-7
    w-100
    px-15
    py-20
    border-gradient-light
    dark:border-gradient-dark
  >
    <img :src="srcImg" height="50" width="50" quality="50" loading="lazy">

    <h2 text-black dark:text-white text-center text-xl>
      {{ title }}
    </h2>

    <p text-black dark:text-gray text-center>
      {{ description }}
    </p>
  </article>
</template>

<template>
  <div class="flex relative justify-center flex-col px-40 content-center dark:bg-black min-w-400 max-w-600">
    <LazyAppHeader />
    <main>
      <slot />
    </main>
    <LazyAppFooter />
  </div>
</template>

<style lang="css">
.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}

@media (prefers-color-scheme: dark) {
  body {
    background-color: black;
  }
}
</style>

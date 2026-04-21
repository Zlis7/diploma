<script setup lang="ts">
const props = defineProps({ title: String, textQRCode: String })
const emit = defineEmits(['exitForm'])

const canvasRef = ref<HTMLCanvasElement | null>(null)

function exitForm() {
  emit('exitForm', false)
}

onMounted(async () => {
  if (!canvasRef.value) {
    return
  }

  const QRCode = (await import('qrcode')).default

  QRCode.toCanvas(
    canvasRef.value,
    props.textQRCode || '',
    {
      width: 700,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#ffffff',
      },
    },
    (error) => {
      console.error('QR code generation failed', error)
    },
  )
})
</script>

<template>
  <article
    class="relative z-5 min-w-65vh min-h-70vh p-10 border flex flex-col justify-center items-center border-black rounded-2xl bg-[#101113]"
  >
    <div>
      <h2 class="text-3xl pb-5 text-white text-start">
        {{ title }}
      </h2>

      <button
        class="absolute top-5 right-5 z-0 opacity-60 cursor-pointer"
        @click="exitForm"
      >
        <img
          src="/shared/exit.svg"
          class="w-6 h-6 bg-[#141517]"
          quality="50"
          loading="lazy"
        >
      </button>
    </div>

    <canvas ref="canvasRef" />
  </article>
</template>

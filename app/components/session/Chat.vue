<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue'
import {
  ref as dbRef,
  onValue,
  push,
  serverTimestamp,
} from 'firebase/database'

const props = defineProps<{
  uid: string
  sessionId: string
  currentUser: { uid: string; displayName: string } | null
  disabled?: boolean   // новый пропс
}>()

const { $database } = useNuxtApp()
const messages = ref<any[]>([])
const newMessage = ref('')
const chatContainer = ref<HTMLElement | null>(null)

let unsubscribe: (() => void) | undefined

onMounted(() => {
  const chatRef = dbRef(
    $database,
    `sessions/${props.uid}/${props.sessionId}/chat`,
  )
  unsubscribe = onValue(chatRef, (snapshot) => {
    const data = snapshot.val()
    if (data) {
      messages.value = Object.entries(data)
        .map(([id, value]) => ({ id, ...(value as object) }))
        .sort((a: any, b: any) => (a.timestamp || 0) - (b.timestamp || 0))
    } else {
      messages.value = []
    }
    scrollToBottom()
  })
})

onUnmounted(() => {
  if (unsubscribe) unsubscribe()
})

async function sendMessage() {
  if (!newMessage.value.trim() || !props.currentUser?.uid || props.disabled) return

  const chatRef = dbRef(
    $database,
    `sessions/${props.uid}/${props.sessionId}/chat`,
  )
  await push(chatRef, {
    uid: props.currentUser.uid,
    displayName: props.currentUser.displayName || 'Аноним',
    text: newMessage.value.trim(),
    timestamp: serverTimestamp(),
  })
  newMessage.value = ''
}

// Функция-обёртка, которая вызывает sendMessage только если не disabled
function handleSendMessage() {
  if (props.disabled) return
  sendMessage()
}

function scrollToBottom() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

function formatTime(timestamp: number | object) {
  if (!timestamp) return ''
  const date = new Date(timestamp as number)
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
</script>

<template>
  <div class="bg-[#101113] border border-gray-600 rounded-2xl p-4">
    <div
      ref="chatContainer"
      class="h-80 overflow-y-auto mb-4 space-y-2 pr-2"
    >
      <div v-for="msg in messages" :key="msg.id" class="flex flex-col">
        <div class="flex items-center gap-2">
          <span class="text-sm text-gray-400">{{ msg.displayName }}</span>
          <span class="text-xs text-gray-500">{{ formatTime(msg.timestamp) }}</span>
        </div>
        <div
          class="p-2 rounded-lg max-w-[80%] break-words"
          :class="
            msg.uid === currentUser?.uid
              ? 'bg-blue-600 text-white self-start'
              : 'bg-gray-700 text-white self-start'
          "
        >
          {{ msg.text }}
        </div>
      </div>
    </div>

    <form @submit.prevent="handleSendMessage" class="flex gap-2">
      <input
        v-model="newMessage"
        type="text"
        placeholder="Введите сообщение..."
        class="flex-1 bg-gray-800 text-white border border-gray-600 rounded-lg p-2 focus:outline-none focus:border-blue-500"
        :disabled="disabled || !currentUser?.uid"
      />
      <button
        type="submit"
        class="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
        :disabled="disabled || !currentUser?.uid"
      >
        Отправить
      </button>
    </form>
    <p v-if="!currentUser?.uid" class="text-red-400 text-sm mt-2">
      Авторизуйтесь, чтобы писать в чат
    </p>
  </div>
</template>


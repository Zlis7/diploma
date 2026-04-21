<script setup lang="ts">
definePageMeta({ ssr: false })

const { user } = useAuth()
const uid = computed(() => user.value?.uid || null)

const { sessions, loading, addSession, deleteSessionCascade, updateSession } = useSessions(uid)
const { profile } = useUserProfile(uid)

const router = useRouter()

const now = Date.now()
const activeSessions = computed(() =>
  sessions.value.filter((s) => s.dateLimit > now),
)
const finishedSessions = computed(() =>
  sessions.value.filter((s) => s.dateLimit <= now),
)

const isShowNewCardModal = ref(false)
const isShowQRCodeModal = ref(false)
const isShowReportModal = ref(false)
const currentSessionForQR = ref<{ name: string; url: string } | null>(null)
const currentReportSessionId = ref<string | null>(null)

function changeIsShowNewCardModal() {
  isShowNewCardModal.value = !isShowNewCardModal.value
}

function openQRCode(sessionData: { name: string; url: string }) {
  const fullUrl = window.location.origin + sessionData.url
  currentSessionForQR.value = { name: sessionData.name, url: fullUrl }
  isShowQRCodeModal.value = true
}

function openPanel(panelKey: string) {
  router.push(`/panel/${panelKey}`)
}

function openReport(sessionId: string) {
  currentReportSessionId.value = sessionId
  isShowReportModal.value = true
}

function closeReport() {
  isShowReportModal.value = false
  currentReportSessionId.value = null
}

function exitForm() {
  isShowNewCardModal.value = false
  isShowQRCodeModal.value = false
  currentSessionForQR.value = null
}

async function handleCreateSession(name: string) {
  const timeSession = profile.value?.timeSession || 5
  await addSession(name, timeSession)
  changeIsShowNewCardModal()
}

function handleCompleteSession(sessionId: string) {
  updateSession(sessionId, { dateLimit: 0 })
}

async function handleDeleteSession(sessionId: string) {
  const session = sessions.value.find((s) => s.id === sessionId)
  if (!session) return

  try {
    await deleteSessionCascade({
      id: session.id,
      uid: uid.value!,
      panelKey: session.panelKey,
      urlLimitInvitation: session.urlLimitInvitation,
    })
  } catch (error) {
    console.error('Ошибка удаления сессии:', error)
    alert('Не удалось удалить сессию')
  }
}

function handleExtendSession(sessionId: string) {
  const session = sessions.value.find((s) => s.id === sessionId)
  if (!session) return
  const extensionMinutes = profile.value?.extensionSession || 5
  const currentDateLimit = Number(session.dateLimit)
  const newDateLimit = currentDateLimit + extensionMinutes * 60 * 1000
  updateSession(sessionId, { dateLimit: newDateLimit })
}
</script>

<template>
  <article>
    <h1 class="hidden absolute">Страница сессии пользователя</h1>

    <section class="z-1 mb-20 max-w-130vh flex flex-col hide-scrollbar">
      <LazySessionContainer
        :title="`Активные сессии (${activeSessions.length})`"
        description="Создайте сессию и дождитесь окончания времени ожидания. Параллельно проводите академические часы с пользой и в конце получите готовый отчет присутствующих."
      >
        <ul
          class="grid justify-start gap-4 max-h-full mt-10"
          grid-cols="[repeat(auto-fill,20rem)]"
        >
          <li
            v-for="session in activeSessions"
            :key="session.id"
            class="list-item"
          >
            <LazySessionActiveCard
              :id="session.id"
              :title="session.name"
              :url="session.urlLimitInvitation"
              :panel-key="session.panelKey"
              :extension-session="profile?.extensionSession"
              @open-q-r-code="openQRCode"
              @open-panel="openPanel"
              @complete="handleCompleteSession"
              @extend="handleExtendSession"
            />
          </li>
          <li class="flex content-center justify-center">
            <button
              class="border-black bg-[#101113] text-white cursor-pointer h-16 w-full rounded-lg text-xl"
              @click="changeIsShowNewCardModal"
            >
              + Создать сессию
            </button>
          </li>
        </ul>
      </LazySessionContainer>

      <LazySessionContainer
        :title="`Законченные сессии (${finishedSessions.length})`"
        description="Воспользуйтесь возможностью моментального доступа к детализированному отчету о вашей сессии. Полная прозрачность и информативность для вашего анализа и планирования. А когда необходимость в данных отпадет — вы легко сможете их удалить."
      >
        <ul
          class="hide-scrollbar grid justify-start gap-4 overflow-y-auto max-h-full mt-10"
          grid-cols="[repeat(auto-fill,20rem)]"
        >
          <li
            v-for="session in finishedSessions"
            :key="session.id"
            class="list-item"
          >
            <LazySessionFinishedCard
              :id="session.id"
              :title="session.name"
              :panel-key="session.panelKey"
              @delete="handleDeleteSession"
              @open-panel="openPanel"
            />
          </li>
        </ul>
      </LazySessionContainer>

      <LazySessionModalCenter v-if="isShowNewCardModal" overflow-hidden>
        <LazySessionNewCard
          :time-session="profile?.timeSession || 5"
          @exit-form="exitForm"
          @create="handleCreateSession"
        />
      </LazySessionModalCenter>

      <LazySessionModalCenter v-if="isShowQRCodeModal" overflow-hidden>
        <LazySessionQRCode
          :title="currentSessionForQR?.name || 'Сессия'"
          :text-q-r-code="currentSessionForQR?.url || ''"
          @exit-form="exitForm"
        />
      </LazySessionModalCenter>

      <LazySessionModalCenter v-if="isShowReportModal" overflow-hidden>
        <LazySessionReport
          :uid="uid"
          :session-id="currentReportSessionId"
          @close="closeReport"
        />
      </LazySessionModalCenter>
    </section>
  </article>
</template>


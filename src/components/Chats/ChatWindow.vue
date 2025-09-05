<template>
  <div class="flex-1 flex flex-col bg-gray-50">
    <!-- Header -->
    <div
      v-if="chatStore.currentConversation"
      class="h-14 flex items-center px-4 border-b bg-white shadow-sm"
    >
      <h2 class="font-bold text-base text-gray-800">
        {{ conversationName }}
      </h2>
    </div>

    <!-- Messages -->
    <div
      ref="messagesContainer"
      class="flex-1 overflow-y-auto p-4 space-y-3"
    >
      <template v-if="chatStore.loadingMessages">
        <p class="text-center text-gray-400">Loading messages...</p>
      </template>
      <template v-else>
        <ChatMessage
          v-for="m in chatStore.messages"
          :key="m.id"
          :message="m"
          :isOwn="m.senderId === userStore.user.id"
        />
      </template>
    </div>

    <!-- Input -->
    <form
      @submit.prevent="handleSend"
      class="border-t bg-white p-3 flex items-center gap-2"
    >
      <input
        v-model="text"
        class="flex-1 border border-slate-700 rounded-full px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
        placeholder="Type a message..."
      />
      <button
        type="submit"
        class="bg-blue-700 font-bold text-white px-4 py-2 rounded-full hover:bg-blue-600 transition"
      >
        Send
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useChatStore } from '../../stores/Chats/ChatStore'
import { useUserStore } from '../../stores/Users/UserStore'
import ChatMessage from '../Chats/ChatMessage.vue'

const chatStore = useChatStore()
const userStore = useUserStore()
const route = useRoute()

const text = ref('')
const messagesContainer = ref(null)

// send message
function handleSend() {
  if (text.value.trim() && chatStore.currentConversation) {
    chatStore.sendMessage(text.value) // ✅ only content
    text.value = ''
  }
}

// auto-scroll on new messages
watch(
  () => chatStore.messages,
  async () => {
    await nextTick()
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop =
        messagesContainer.value.scrollHeight
    }
  },
  { deep: true }
)

// conversation header name
const conversationName = computed(() => {
  const convo = chatStore.currentConversation
  if (!convo) return 'Conversation'

  if (convo.name) return convo.name

  if (convo.participants) {
    const other = convo.participants.find(
      (p) => p.id !== userStore.user.id
    )
    return other?.name || 'Direct Chat'
  }

  return 'Conversation'
})

// socket listener
onMounted(() => {
  if (chatStore.socket) {
    chatStore.socket.on('new-message', (msg) => {
      if (msg.conversationId === chatStore.currentConversation?.id) {
        chatStore.messages.push(msg)
      }
    })
  }
})
</script>

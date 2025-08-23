<!-- ChatWindow.vue -->
<template>
  <div class="flex-1 flex flex-col bg-gray-50">
    <div v-if="chatStore.currentConversation" class="h-14 flex items-center px-4 border-b bg-white shadow-sm">
      <h2 class="font-bold text-base text-gray-800">
        {{ conversationName }}
      </h2>
    </div>


    <!-- Messages -->
    <div 
      ref="messagesContainer"
      class="flex-1 overflow-y-auto p-4 space-y-3">
      <template v-if="chatStore.loadingMessages">
        <p class="text-center text-gray-400">Loading messages...</p>
      </template>
      <template v-else>
        <ChatMessage
          v-for="m in chatStore.messages"
          :key="m.id"
          :message="m"
          :isOwn="m.senderId === userStore.user.id"/>
      </template>
    </div>

    <!-- Input -->
    <form 
      @submit.prevent="handleSend" 
      class="border-t bg-white p-3 flex items-center gap-2">
      <input
        v-model="text"
        class="flex-1 border border-slate-700 rounded-full px-4 py-2 focus:outline-none focus:ring focus:ring-blue-200"
        placeholder="Type a message..."/>
      <button 
        type="submit" 
        class="bg-blue-700 font-bold text-white px-4 py-2 rounded-full hover:bg-blue-600 transition">
        Send
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, watch, nextTick, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore';
import ChatMessage from '../Chats/ChatMessage.vue';

const chatStore = useChatStore();
const userStore = useUserStore();
const route = useRoute();

const text = ref('');
const messagesContainer = ref(null);

// --- Send message ---
function handleSend() {
  if (text.value.trim()) {
    chatStore.sendMessage({
      text: text.value,
      recipientId: route.params.id
    });
    text.value = '';
  }
}

// --- Auto-scroll when messages change ---
watch(
  () => chatStore.messages,
  async () => {
    await nextTick();
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
    }
  },
  { deep: true }
);

// --- conversation name above inbox ---
const currentConversation = computed(() => chatStore.currentConversation);

const conversationName = computed(() => {
  if (currentConversation.value?.name) {
    return currentConversation.value.name;
  }
  const otherUser = userStore.getUserById(route.params.id);
  return otherUser?.name || 'Direct Chat';
});

// --- Socket listener for incoming messages ---
onMounted(() => {
  if (chatStore.socket) {
    chatStore.socket.on('new-message', (msg) => {
      // Only push messages for the current conversation or direct user
      if (
        msg.conversationId === chatStore.currentConversation?.id ||
        msg.senderId == route.params.id ||
        msg.recipientId == route.params.id
      ) {
        chatStore.messages.push(msg);
      }
    });
  }
});
</script>


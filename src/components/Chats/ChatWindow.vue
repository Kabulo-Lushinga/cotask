<template>
  <div class="flex-1 flex flex-col bg-gray-50">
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
        placeholder="Type a message..."/>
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
import { ref, watch, nextTick } from 'vue';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore';
import ChatMessage from '../Chats/ChatMessage.vue';

const chatStore = useChatStore();
const userStore = useUserStore();

const text = ref('');
const messagesContainer = ref(null);

function handleSend() {
  if (text.value.trim()) {
    chatStore.sendMessage(text.value);
    text.value = '';
  }
}

// Watch messages and scroll down when they change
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
</script>

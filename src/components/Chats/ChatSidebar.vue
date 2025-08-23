<!-- ChatSidebar.vue -->
<template>
  <div class="flex flex-col h-screen w-80 border-r bg-white"> 
    <!-- New Chat Button -->
    <div class="p-4 border-b">
      <button
        class="w-full py-2 bg-blue-700 font-bold hover:bg-blue-600 text-white rounded-md transition"
        @click="showNewChat = true">
        + New Chat
      </button>
    </div>

    <NewChatModal v-if="showNewChat" @close="showNewChat = false" />

    <!-- Search -->
    <div class="p-3 border-b">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search chats..."
        class="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:border-blue-400 text-sm"/>
    </div>

    <!-- Conversations List -->
    <div class="flex-1 overflow-y-auto">
      <ul>
       <li
        v-for="conv in filteredConversations"
        :key="conv.id"
        @click="openChat(conv)"
        class="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-gray-100 transition"
        :class="{ 'bg-gray-50': chatStore.currentConversation?.id === conv.id }">

          <!-- Avatar (Initials fallback) -->
          <div class="w-10 h-10 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold">
            {{ getConversationName(conv).charAt(0).toUpperCase() }}
          </div>

          <!-- Chat Info -->
          <div class="flex-1 min-w-0">
            <div class="flex justify-between items-center">
              <span class="font-medium truncate">
                {{ getConversationName(conv) }}
              </span>
              <span class="text-xs text-gray-400">
                {{ formatTime(conv.lastMessage?.createdAt) }}
              </span>
            </div>
            <div class="flex justify-between items-center">
              <p class="text-sm text-gray-500 truncate">
                {{ conv.lastMessage?.content || 'No messages yet' }}
              </p>
              <span
                v-if="conv.unreadCount"
                class="ml-2 bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                {{ conv.unreadCount }}
              </span>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore';
import NewChatModal from './NewChatModal.vue';
import { useRouter } from 'vue-router';

const chatStore = useChatStore();
const userStore = useUserStore();
const router = useRouter();

const searchQuery = ref('');
const showNewChat = ref(false);

// Open conversation and route
function openChat(conv) {
  chatStore.openConversation(conv); // update currentConversation in store

  if (conv.isGroup) {
    router.push(`/chats/group/${conv.id}`);
  } else {
    // For 1-to-1 chats: route by the *other participant’s id*
    const recipient = conv.participants.find(p => p.id !== userStore.user.id);
    if (recipient) {
      router.push(`/chats/${recipient.id}`);
    }
  }
}

// Filter conversations based on search
const filteredConversations = computed(() => {
  if (!searchQuery.value) return chatStore.conversations;
  return chatStore.conversations.filter(conv =>
    (conv.name || getConversationName(conv))
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase())
  );
});

// Helper: fallback to participant names if no group name
function getConversationName(conv) {
  if (conv.name) return conv.name;
  if (!conv.participants) return 'Conversation';
  return conv.participants
    .filter(p => p.id !== userStore.user.id)
    .map(p => p.name || p.username)
    .join(', ');
}

// Time formatter for last message
function formatTime(timestamp) {
  if (!timestamp) return '';
  const date = new Date(timestamp);
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// Load users and conversations
onMounted(() => {
  chatStore.initSocket();       
  chatStore.fetchConversations(); 
  userStore.fetchUsers();
});
</script>

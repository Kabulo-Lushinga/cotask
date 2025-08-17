<!--ChatSidebar.vue-->
<template>
  <div class="flex flex-end flex-col h-screen  ml-94"> 

    <!-- Header / Search -->
    <div class="p-4 border-b border-gray-200 shrink-0"> 
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search chats..."
        class="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-400"
      />
    </div>

    <!-- Conversations List -->
    <div class="flex-1 overflow-y-auto "> 
      <ul class="divide-y divide-gray-200">
        <li
          v-for="conv in filteredConversations"
          :key="conv.id"
          @click="selectConversation(conv)"
          class="flex flex-col px-4 py-3 cursor-pointer hover:bg-gray-100 transition-colors"
          :class="{ 'bg-white': chatStore.currentConversation?.id === conv.id }"
        >
          <div class="flex items-center justify-between">
            <span class="font-medium truncate">{{ conv.name || 'Direct Chat' }}</span>
            <span
              v-if="conv.unreadCount"
              class="ml-2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded-full"
            >
              {{ conv.unreadCount }}
            </span>
          </div>
          <p class="text-sm text-gray-500 truncate">
            {{ conv.lastMessage?.content || 'No messages yet' }}
          </p>
        </li>
      </ul>
    </div>

    <!-- Footer -->
    <div class="p-4 border-t border-gray-200 shrink-0">
      <button
        class="w-full py-2 bg-blue-500 font-bold hover:bg-blue-600 text-white rounded-md transition"
        @click="$emit('new-conversation')">
        + New Chat
      </button>
    </div>
  </div>
</template>



<script setup>
import { ref, computed, onMounted } from 'vue';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore'

const chatStore = useChatStore();
const userStore = useUserStore();

// Search input
const searchQuery = ref('');

// Filtered conversations based on search
const filteredConversations = computed(() => {
  if (!searchQuery.value) return chatStore.conversations;
  return chatStore.conversations.filter(conv =>
    (conv.name || '')
      .toLowerCase()
      .includes(searchQuery.value.toLowerCase())
  );
});

// Select a conversation
function selectConversation(conv) {
  chatStore.selectConversation(conv);
}

// Load conversations on mount
onMounted(() => {
  chatStore.fetchConversations();
  userStore.fetchUsers();
});
</script>

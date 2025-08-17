<!--ChatHeader.vue-->
<template> 
  <div class="h-16 flex items-center justify-between px-4 border-b bg-white shadow-sm">
    <div>
      <h2 class="font-bold text-base text-gray-800 truncate">
        {{ conversation?.name || 'Select a conversation' }}
      </h2>
      <p v-if="conversation" class="text-sm text-gray-500 truncate">
        {{ participants.map(u => u.name).join(', ') }}
      </p>
    </div>
    <div v-if="conversation" class="flex items-center gap-1">
      <button class="text-gray-500 hover:text-gray-700">⋮</button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore'

const chatStore = useChatStore();
const userStore = useUserStore();

const conversation = computed(() => chatStore.currentConversation);

// Resolve participants into full user objects
const participants = computed(() => {
  if (!conversation.value?.participants) return [];
  return conversation.value.participants.map(id =>
    userStore.getUserById(id)
  ).filter(Boolean);
});
</script>



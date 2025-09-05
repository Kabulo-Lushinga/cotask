<!--ChatHeader.vue-->
<template> 
  <div class="h-16 flex items-center justify-between px-4 border-b bg-white shadow-sm">
    <div>
     <h2 class="font-bold text-base text-gray-800 truncate">
  <template v-if="conversation?.type === 'group'">
    {{ conversation?.name }}
  </template>
  <template v-else>
    {{ participants[0]?.name || 'Direct Chat' }}
  </template>
</h2>

     <p v-if="conversation" class="text-sm text-gray-500 truncate">
  {{ participants.map(u => u.id === userStore.user.id ? u.name + ' (me)' : u.name).join(', ') }}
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
import { useUserStore } from '../../stores/Users/UserStore';

const chatStore = useChatStore();
const userStore = useUserStore();

const conversation = computed(() => chatStore.currentConversation);

const participants = computed(() => {
  if (!conversation.value?.participants) return []
  return conversation.value.participants.filter(p => p.id !== userStore.user.id)
})
</script>


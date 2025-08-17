<!--ChatMessage.vue-->
<template>
  <div
    class="flex w-full px-4 mb-2"
    :class="isOwn ? 'justify-end' : 'justify-start'"
  >
    <!-- Avatar (only for other users) -->
    <img
      v-if="!isOwn && sender"
      :src="sender.avatar || '/default-avatar.png'"
      alt="avatar"
      class="w-8 h-8 rounded-full mr-2 self-end"
    />

    <!-- Message Bubble -->
    <div
      :class="[ 
        'max-w-md px-4 py-2 rounded-lg shadow relative',
        isOwn ? 'bg-blue-800 font-bold text-white ml-auto' : 'bg-gray-200 text-gray-900'
      ]"
    >
      <p v-if="!isOwn" class="text-xs font-semibold text-gray-700 mb-1">
        {{ sender?.name }}
      </p>
      <p>{{ message.content }}</p>
      <span class="block text-xs mt-1 opacity-70 text-right">
        {{ new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
      </span>
    </div>
  </div>
</template>


<script setup>
import { computed } from 'vue';
import { useUserStore } from '../../stores/Users/UserStore'

const props = defineProps({
  message: Object,
  isOwn: Boolean
});

const userStore = useUserStore();
const sender = computed(() => userStore.getUserById(props.message.senderId));
</script>

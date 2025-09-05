<!--components/Chats/ChatMessage.vue -->
<template>
  <div
    class="flex w-full px-4 mb-2"
    :class="isOwn ? 'justify-end' : 'justify-start'"
  >
    <!-- Avatar (only for other users) -->
    <img
      v-if="!isOwn && sender"
      :src="sender?.avatar || '/default-avatar.png'"
      alt="avatar"
      class="w-8 h-8 rounded-full mr-2 self-end"
    />

    <!-- Message Bubble -->
    <div
      :class="[
        'max-w-md px-4 py-2 rounded-lg shadow relative',
        isOwn ? 'bg-blue-700 text-white ml-auto' : 'bg-gray-200 text-gray-900'
      ]"
    >
      <p v-if="sender" class="text-[12px] font-semibold mb-1"
      :class="isOwn ? 'text-blue-200' : 'text-gray-700'">
      {{ isOwn ? sender.name + ' (me)' : sender.name }}
    </p>


      <p>{{ message.content }}</p>
      <span class="block text-[10px] mt-1 opacity-70 text-right">
        {{ formattedTime }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useUserStore } from '../../stores/Users/UserStore'

const props = defineProps({
  message: { type: Object, required: true },
  isOwn: { type: Boolean, default: false }
})

const userStore = useUserStore()

// find sender from store
const sender = computed(() => userStore.getUserById(props.message.senderId))

// format timestamp
const formattedTime = computed(() =>
  new Date(props.message.createdAt).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
  })
)
</script>

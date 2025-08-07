<template>
  <li
    class="border border-gray-200 rounded-lg bg-white shadow-sm hover:bg-slate-200"
    :class="{ 'bg-gray-100': !notification.read }"
  >
    <router-link
      :to="`/${userRole}/notifications/${notification.id}`"
      class="block p-4"
    >
      <div class="flex justify-between items-start">
        <!-- Left -->
        <div class="flex-1">

          <!-- Title -->
          <h3 class="text-sm font-bold text-blue-900 hover:underline block w-fit">
            {{ notification.title }}
          </h3>

          <!-- Message -->
          <p class="text-gray-900 text-sm mt-1">{{ notification.message }}</p>
          <p class="text-xs text-gray-700 mt-2">{{ formatDate(notification.createdAt) }}</p>
        </div>

      </div>
    </router-link>

    <!-- Action buttons -->
    <div class="flex justify-end mt-2 space-x-3 pr-4 pb-2">
      <button
        v-if="!notification.read"
        @click="$emit('mark-as-read', notification.id)"
        class="text-blue-500 hover:underline text-sm"
      >
        Mark as read
      </button>

      <button
        @click="$emit('delete', notification.id)"
        class="text-red-600 hover:underline text-sm"
      >
        Delete
      </button>
    </div>
  </li>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/Auth/AuthStore'

const { user } = useAuthStore()
const userRole = user?.role || 'employee'

const props = defineProps({
  notification: Object
})

defineEmits(['mark-as-read', 'delete'])

const expanded = ref(false)

const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleString()
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<!-- src/components/UI/Toast.vue -->
<template>
  <transition
    enter-active-class="transform ease-out duration-300 transition"
    enter-from-class="translate-y-[-10px] opacity-0"
    enter-to-class="translate-y-0 opacity-100"
    leave-active-class="transition ease-in duration-100"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="toast.show"
      class="fixed top-5 left-1/2 -translate-x-1/2 bg-white shadow-lg rounded-lg px-4 py-3 border flex items-center space-x-2"
      :class="toast.type === 'success' ? 'border-green-400' : 'border-red-400'"
    >
      <span
        :class="toast.type === 'success' ? 'text-green-600' : 'text-red-600'"
        class="text-sm font-medium"
      >
        {{ toast.message }}
      </span>
    </div>
  </transition>
</template>

<script setup>
import { useToastStore } from '../../stores/Toast'

const toast = useToastStore()
</script>

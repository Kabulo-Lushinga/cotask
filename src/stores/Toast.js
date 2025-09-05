// src/stores/toastStore.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useToastStore = defineStore('toast', () => {
  const show = ref(false)
  const message = ref('')
  const type = ref('success') // success | error | info | warning

  function triggerToast(msg, toastType = 'success') {
    message.value = msg
    type.value = toastType
    show.value = true

    setTimeout(() => {
      show.value = false
    }, 3000)
  }

  return { show, message, type, triggerToast }
})

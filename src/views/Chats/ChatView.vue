<!--ChatView.vue-->
<template>
  <div class="flex h-screen bg-gray-100">
    
    <!-- Sidebar -->
    <div class="text-sm w-16 md:w-20 lg:w-24 border-r border-gray-200 bg-white fixed left-0 top-0 h-full z-20">
      <Sidebar />
    </div>
  

    <!-- Main Chat Wrapper -->
    <div class="text-sm flex flex-1 ml-16 md:ml-18 lg:ml-22">

      <!-- Chat Sidebar -->
      <div class="text-sm w-54 ml-48 border-r border-gray-200 bg-gray-50">

        <ChatSidebar />
      </div>

      <!-- Main Chat Area -->
      <div class="flex flex-col flex-1">
         <!-- <div class="flex flex-col flex-1 ml-14"></div> -->
      <h2 class="text-xl font-bold ml-4 text-gray-800 mb-2 mt-6 ">Messages</h2>

        <!-- Header -->
        <ChatHeader />

        <!-- Role-specific intro -->
        <div class="px-4 py-2 bg-gray-50 border-b text-sm text-gray-600">
          <span v-if="role === 'admin'">You can see all conversations across the platform.</span>
          <span v-else-if="role === 'supervisor'">You can chat with your team members.</span>
          <span v-else-if="role === 'employee'">You can chat with your supervisor and colleagues.</span>
        </div>

        <!-- Chat Messages -->
        <ChatWindow class="flex-1 overflow-y-auto" />

        <!-- Input -->
        <!-- <div class="border-t border-gray-300 p-4 bg-white">
          <div class="flex items-center gap-2">
            <input
              v-model="newMessage"
              type="text"
              placeholder="Type a message..."
              class="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:ring focus:border-blue-400"
              @keyup.enter="sendMessage"
            />
            <button
              @click="sendMessage"
              class="text-sm font-bold bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Send
            </button>
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>




<script setup>
import { ref, computed } from 'vue'
import { useChatStore } from '../../stores/Chats/ChatStore'
import { useAuthStore } from '../../stores/Auth/AuthStore'

import Sidebar from '../../components/Navigation/Sidebar.vue'
import ChatSidebar from '../../components/Chats/ChatSidebar.vue'
import ChatHeader from '../../components/Chats/ChatHeader.vue'
import ChatWindow from '../../components/Chats/ChatWindow.vue'
import ChatMessage from '../../components/Chats/ChatMessage.vue'

const chatStore = useChatStore()
const auth = useAuthStore()
const role = computed(() => auth.user?.role)

const newMessage = ref('')

// Handle sending
async function sendMessage() {
  if (!newMessage.value.trim()) return
  await chatStore.sendMessage(newMessage.value)
  newMessage.value = ''
}
</script>

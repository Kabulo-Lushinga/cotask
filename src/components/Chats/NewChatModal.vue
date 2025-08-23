<template>
  <div class="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
    <div class="bg-white rounded-lg w-96 p-4">
      <h2 class="text-lg font-bold mb-4">New Chat</h2>

      <!-- Search -->
      <input 
        v-model="searchQuery" 
        type="text" 
        placeholder="Search user or group..." 
        class="w-full border px-3 py-2 rounded mb-4 focus:outline-none focus:ring focus:border-blue-400"
      />

      <!-- Tabs -->
      <div class="flex border-b mb-4">
        <button 
          class="flex-1 py-2 text-center"
          :class="activeTab === 'users' ? 'font-bold border-b-2 border-blue-600' : 'text-gray-500'"
          @click="activeTab = 'users'"
        >
          Users
        </button>
        <button 
          class="flex-1 py-2 text-center"
          :class="activeTab === 'groups' ? 'font-bold border-b-2 border-blue-600' : 'text-gray-500'"
          @click="activeTab = 'groups'"
        >
          Groups
        </button>
      </div>

      <!-- List -->
      <ul class="max-h-64 overflow-y-auto">
        <li 
          v-for="item in filteredList" 
          :key="item.id"
          class="flex justify-between items-center p-2 cursor-pointer hover:bg-gray-100"
          @click="selectParticipant(item)"
        >
          <span>{{ item.name }}</span>
          <span class="text-gray-500 text-sm">➤</span>
        </li>
      </ul>

      <button 
        class="mt-4 w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-600" 
        @click="$emit('close')"
      >
        Cancel
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useChatStore } from '../../stores/Chats/ChatStore';
import { useUserStore } from '../../stores/Users/UserStore';
import { useRouter } from 'vue-router';

const userStore = useUserStore();
const chatStore = useChatStore();
const router = useRouter();
const emit = defineEmits(["close"]); 

const searchQuery = ref('');
const activeTab = ref('users'); // users | groups

onMounted(() => {
  userStore.fetchUsers();
  chatStore.fetchGroups(); // 👈 make sure you have this in your store
});

const filteredList = computed(() => {
  const list = activeTab.value === 'users' ? userStore.users : chatStore.groups;
  if (!searchQuery.value) return list;
  return list.filter(item =>
    item.name.toLowerCase().includes(searchQuery.value.toLowerCase())
  );
});

async function selectParticipant(item) {
  try {
    let convo;

    if (activeTab.value === 'users') {
      convo = await chatStore.startConversation({ participantIds: [item.id] });
    } else {
      convo = await chatStore.startConversation({ groupId: item.id });
    }

    chatStore.openConversation(convo);

    const currentUser = JSON.parse(localStorage.getItem("user"));
    const role = currentUser?.role || "employee";

    router.push(`/${role}/messages/${convo.id}`);
    emit('close');
  } catch (e) {
    console.error("Failed to start conversation", e);
  }
}
</script>

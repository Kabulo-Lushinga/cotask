<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <main class="flex-1 p-6 overflow-y-auto">
      <h2 class="text-xl font-bold text-gray-800 mb-2">Notifications</h2>

      <!-- Loading State -->
      <div v-if="notificationStore.loading" class="text-base text-gray-500">
        Loading notifications...
      </div>

      <!-- Empty State -->
      <div v-else-if="notificationStore.notifications.length === 0" class="text-base text-gray-500">
        No notifications yet.
      </div>

      <!-- Notifications List -->
      <ul v-else class="space-y-4">
        <li
          v-for="notification in notificationStore.notifications"
          :key="notification.id"
          class="p-4 border border-gray-200 rounded-lg bg-white shadow-sm flex items-start justify-between"
          :class="{ 'bg-gray-100': !notification.read }"
        >
          <div>
            <p class="font-semibold text-gray-800 text-sm">{{ notification.title }}</p>
            <p class="text-gray-600 text-sm mt-1">{{ notification.message }}</p>
            <p class="text-xs text-gray-400 mt-2">{{ formatDate(notification.createdAt) }}</p>
          </div>
          <div class="flex items-center space-x-4 ml-4">
            <!-- Mark as Read -->
            <button
              v-if="!notification.read"
              @click="handleMarkAsRead(notification.id)"
              class="text-blue-600 hover:underline text-sm"
            >
              Mark as read
            </button>

            <!-- Delete -->
            <button
              @click="handleDelete(notification.id)"
              class="text-red-600 hover:underline text-sm"
            >
              Delete
            </button>
          </div>
        </li>
      </ul>
    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useNotificationStore } from '../../stores/Notifications/NotificationsStore';
import Sidebar from '../../components/Navigation/Sidebar.vue';

const notificationStore = useNotificationStore();

// Fetch notifications on mount
onMounted(() => {
  notificationStore.fetchNotifications();
  notificationStore.fetchUnreadCount(); 
});

// Format date nicely
const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleString();
};

// Mark a notification as read
const handleMarkAsRead = async (id) => {
  await notificationStore.markAsRead(id);
  await notificationStore.fetchNotifications(); // refresh UI
};

// Delete a notification
const handleDelete = async (id) => {
  await notificationStore.deleteNotification(id);
  await notificationStore.fetchNotifications(); // refresh UI
};
</script>

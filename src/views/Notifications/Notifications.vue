<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar />

    <!-- Main Content -->
    <main class="flex-1 pt-12 p-3 md:p-6 overflow-auto">
      <h2 class="text-xl font-bold text-gray-800 mb-2">Notifications</h2>

      <!-- Loading State -->
      <div v-if="notificationStore.loading" class="text-sm text-gray-500">
        Loading notifications...
      </div>

      <!-- Empty State -->
      <div v-else-if="notificationStore.notifications.length === 0" class="text-base text-gray-500">
        No notifications yet.
      </div>

      <!-- Notifications List -->
        <ul v-else class="space-y-4">
        <NotificationCard
            v-for="notification in notificationStore.notifications"
            :key="notification.id"
            :notification="notification"
            :markAsRead="handleMarkAsRead"
            :deleteNotification="handleDelete"/>
        </ul>

    </main>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useNotificationStore } from '../../stores/Notifications/NotificationsStore';
import NotificationCard from '../../components/Notifications/NotificationCard.vue';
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

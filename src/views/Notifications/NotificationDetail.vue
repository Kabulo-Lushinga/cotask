<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <main class="flex-1 pt-12 p-3 md:p-6 overflow-auto">
      <h2 class="text-xl font-bold text-gray-800 mb-4">Details</h2>

      <div v-if="!notification" class="text-gray-500">Loading...</div>

      <div v-else class="bg-white p-4 shadow rounded">
        <h3 class="text-sm font-bold text-blue-900 mb-2">{{ notification.title }}</h3>
        <p class="text-sm text-gray-700 mb-2">{{ notification.message }}</p>
        <p class="text-xs text-gray-500">Received on: {{ formatDate(notification.createdAt) }}</p>

        <!-- Related Task -->
        <div v-if="notification.task" class="mt-4">
          <h4 class="font-semibold text-gray-800 mb-1">Related Task</h4>
          <p class="text-sm text-gray-700"><strong>Title:</strong> {{ notification.task.title }}</p>
          <p class="text-sm text-gray-700"><strong>Description:</strong> {{ notification.task.description }}</p>
          <p class="text-sm text-gray-700"><strong>Status:</strong> {{ notification.task.status }}</p>
          <p class="text-sm text-gray-700"><strong>Due:</strong> {{ formatDate(notification.task.dueDate) }}</p>

          <!-- Task Actions -->
          <div class="mt-4 space-x-2">
            <button
              @click="markInProgress"
              class="bg-yellow-500 text-white px-3 py-1 rounded"
            >
              Mark In Progress
            </button>
            <button
              @click="markComplete"
              class="bg-green-600 text-white px-3 py-1 rounded"
            >
              Mark Complete
            </button>
            <button
              @click="goToTaskDetails(notification.task.id)"
              class="bg-blue-600 text-white px-3 py-1 rounded"
            >
              View Task Details
            </button>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Sidebar from '../../components/Navigation/Sidebar.vue';
import { useNotificationStore } from '../../stores/Notifications/NotificationsStore';
import { useTaskStore } from '../../stores/Tasks/TaskStore';

const route = useRoute();
const router = useRouter();
const taskStore = useTaskStore();
const notificationStore = useNotificationStore();
const notification = ref(null);

const fetchNotification = async () => {
  const id = route.params.id;
  notification.value = await notificationStore.fetchNotificationById(id);
};

onMounted(fetchNotification);

const formatDate = (date) => new Date(date).toLocaleString();

const markInProgress = async () => {
  if (!notification.value?.task) return;
  await notificationStore.updateTaskStatus(notification.value.task.id, 'in_progress');
  await fetchNotification();
};

const markComplete = async () => {
  if (!notification.value?.task) return;
  await notificationStore.updateTaskStatus(notification.value.task.id, 'completed');
  await fetchNotification();
};

const goToTaskDetails = (taskId) => {
  router.push({ name: 'task-details', params: { id: taskId } });
};
</script>

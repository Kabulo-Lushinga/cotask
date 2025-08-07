import { defineStore } from 'pinia';
import NotificationService from '@/services/NotificationService';
import socket from '@/services/socket'; 

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
    unreadCount: 0,
    loading: false,
    error: null,
  }),

  actions: {
        // INIT SOCKET LISTENERS SAFELY INSIDE AN ACTION
    initSocketListeners() {
      socket.on('new-notification', (payload) => {
        this.notifications.unshift({ ...payload, read: false });
        this.unreadCount += 1;
      });

      socket.on('notification-read', (id) => {
        const notification = this.notifications.find(n => n.id === id);
        if (notification && !notification.read) {
          notification.read = true;
          this.unreadCount = Math.max(this.unreadCount - 1, 0);
        }
      });
    },

    async fetchNotifications() {
      try {
        this.loading = true;
        const res = await NotificationService.getUserNotifications();
        this.notifications = res.data;
        this.updateUnreadCount();
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch notifications.';
      } finally {
        this.loading = false;
      }
    },

    async fetchNotificationById(id) {
      try {
        const res = await NotificationService.getNotification(id);
        return res.data;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch notification details.';
        return null;
      }
    },

    async fetchUnreadCount() {
      try {
        const res = await NotificationService.getUnreadCount();
        this.unreadCount = res.data.unreadCount;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch unread count.';
      }
    },

    updateUnreadCount() {
      this.unreadCount = this.notifications.filter(n => !n.read).length;
    },

    async markAsRead(id) {
      try {
        await NotificationService.markAsRead(id);
        this.notifications = this.notifications.map(n =>
          n.id === id ? { ...n, read: true } : n
        );
        await this.fetchUnreadCount();
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to mark notification as read.';
      }
    },

    async markAllAsRead() {
      try {
        await NotificationService.markAllAsRead();
        this.notifications = this.notifications.map(n => ({ ...n, read: true }));
        this.unreadCount = 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to mark all notifications as read.';
      }
    },

    async deleteNotification(id) {
      try {
        await NotificationService.deleteNotification(id);
        this.notifications = this.notifications.filter(n => n.id !== id);
        await this.fetchUnreadCount();
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete notification.';
      }
    },

    async clearAll() {
      try { 
        await NotificationService.clearAllNotifications();
        this.notifications = [];
        this.unreadCount = 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to clear all notifications.';
      }
    },
  },
});

// Real-time updates 
// socket.on('new-notification', (payload) => {
//   const store = useNotificationStore(); 
//   store.notifications.unshift({ ...payload, read: false });
//   store.unreadCount += 1;
// });

// socket.on('notification-read', (id) => {
//   const store = useNotificationStore();
//   const notification = store.notifications.find(n => n.id === id);
//   if (notification && !notification.read) {
//     notification.read = true;
//     store.unreadCount = Math.max(store.unreadCount - 1, 0);
//   }
// });

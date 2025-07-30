import api from './ApiService';

export default class NotificationService {
  // ✅ Get all notifications for the current user
  static async getUserNotifications() {
    return await api.get('/notifications');
  }

  // ✅ Get a specific notification by ID
  static async getNotification(id) {
    return await api.get(`/notifications/${id}`);
  }

  // ✅ Mark a specific notification as read
  static async markAsRead(id) {
    return await api.put(`/notifications/${id}/read`);
  }

  // ✅ Mark all notifications as read
  static async markAllAsRead() {
    return await api.put('/notifications/mark-all-read');
  }

  // ✅ Delete a specific notification
  static async deleteNotification(id) {
    return await api.delete(`/notifications/${id}`);
  }

  // ✅ Get unread notification count
  static async getUnreadCount() {
    return await api.get('/notifications/count/unread');
  }

  // ✅ Clear all notifications
  static async clearAllNotifications() {
    return await api.delete('/notifications/clear-all');
  }
}

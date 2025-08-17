import api from './ApiService';

export default class ChatService {
  // 🧵 Conversations

  // Start a new conversation (1-on-1 or group)
  static async startConversation(payload) {
    // payload = { participantIds: [...], name?: 'Group Name' }
    return await api.post('/chat/start', payload);
  }

  // Get all conversations for the current user
  static async getUserConversations() {
    return await api.get('/chat/my');
  }

  // Add users to a group conversation
  static async addToGroup(payload) {
    // payload = { conversationId, userIds: [...] }
    return await api.post('/chat/group/add', payload);
  }

  // Leave a group conversation
  static async leaveGroup(conversationId) {
    return await api.delete(`/chat/group/${conversationId}/leave`);
  }

  // 💬 Messages

  // Send a message to a conversation
  static async sendMessage(payload) {
    // payload = { conversationId, content }
    return await api.post('/chat/send', payload);
  }

  // Get all messages for a conversation
  static async getMessages(conversationId) {
    return await api.get(`/chat/${conversationId}/messages`);
  }
}

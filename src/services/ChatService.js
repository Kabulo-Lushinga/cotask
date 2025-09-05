import api from './ApiService';

export default class ChatService {
  // --- Conversations ---

  // Start a new conversation (1-on-1 or group)
  static async startConversation({ receiverId, name, description, type }) {
    const { data } = await api.post('/chat/start', {
      receiverId,
      name,
      description,
      type,
    });
    return this.normalizeConversation(data);
  }

  // Get all conversations for the current user
  static async getUserConversations() {
    const { data } = await api.get('/chat/my');
    return {
      groups: (data.groups || []).map(this.normalizeConversation),
      privateChats: (data.privateChats || []).map(this.normalizeConversation),
    };
  }

  // Ensure a private chat exists (or create)
  static async getOrCreateConversation(targetUserId) {
    const { groups, privateChats } = await this.getUserConversations();
    const exists = privateChats.find(c => 
      c.participants?.some(p => p.id === targetUserId)
    );

    if (exists) return exists;

    return await this.startConversation({ receiverId: targetUserId });
  }

  // Add user to group
  static async addToGroup({ groupId, userId }) {
    const { data } = await api.post('/chat/group/add', { groupId, userId });
    return data; // controller already returns updated participants
  }

  // Leave group
  static async leaveGroup(groupId) {
    const { data } = await api.delete(`/chat/group/${groupId}/leave`);
    return data;
  }

  // --- Messages ---

  static async sendMessage({ receiverId, groupId, content }) {
    const { data } = await api.post('/chat/send', {
      receiverId,
      groupId,
      content,
    });
    return this.normalizeMessage(data?.data ?? data);
  }

  static async getMessages(conversationId, type = 'private') {
    const { data } = await api.get(
      `/chat/${conversationId}/messages?type=${type}`
    );
    return (data || []).map(this.normalizeMessage);
  }

  // --- Normalizers ---

  static normalizeConversation(convo) {
    if (!convo) return null;

    return {
      id: convo.id,
      type: convo.type,
      name: convo.name,
      description: convo.description || null,
      participants: convo.participants || [],
      lastMessage: convo.lastMessage || null,
      unreadCount: convo.unreadCount || 0,
      conversationKey: convo.conversationKey,
    };
  }

  static normalizeMessage(msg) {
    if (!msg) return null;
    return {
      id: msg.id,
      sender: msg.sender,
      content: msg.content,
      createdAt: msg.createdAt,
      status: msg.status || 'sent',
      conversationKey: msg.conversationKey,
    };
  }
}

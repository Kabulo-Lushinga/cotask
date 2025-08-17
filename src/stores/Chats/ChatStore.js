import { defineStore } from 'pinia';
import ChatService from '@/services/ChatService';

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],
    currentConversation: null,
    messages: [],
    loadingMessages: false,
  }),

  actions: {
    // Conversations
    async fetchConversations() {
      try {
        const { data } = await ChatService.getUserConversations();
        this.conversations = data;
      } catch (err) {
        console.error('Error fetching conversations:', err);
      }
    },

    async startConversation(payload) {
      try {
        const { data } = await ChatService.startConversation(payload);
        this.conversations.push(data); // Add new convo to state
        return data;
      } catch (err) {
        console.error('Error starting conversation:', err);
      }
    },

    async addToGroup(payload) {
      try {
        await ChatService.addToGroup(payload);
      } catch (err) {
        console.error('Error adding to group:', err);
      }
    },

    async leaveGroup(conversationId) {
      try {
        await ChatService.leaveGroup(conversationId);
        // Remove from local state
        this.conversations = this.conversations.filter(c => c.id !== conversationId);
        if (this.currentConversation?.id === conversationId) {
          this.currentConversation = null;
          this.messages = [];
        }
      } catch (err) {
        console.error('Error leaving group:', err);
      }
    },

    // Messages
    async openConversation(convo) {
      try {
        this.currentConversation = convo;
        this.loadingMessages = true;
        const { data } = await ChatService.getMessages(convo.id);
        this.messages = data;
      } catch (err) {
        console.error('Error opening conversation:', err);
      } finally {
        this.loadingMessages = false;
      }
    },

    async sendMessage(content) {
      if (!this.currentConversation) return;
      try {
        const payload = {
          conversationId: this.currentConversation.id,
          content,
        };
        const { data } = await ChatService.sendMessage(payload);
        this.messages.push(data);
      } catch (err) {
        console.error('Error sending message:', err);
      }
    }
  }
});

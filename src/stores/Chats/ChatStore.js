import { defineStore } from 'pinia';
import ChatService from '@/services/ChatService';
import { io } from 'socket.io-client';
import { useUserStore } from '@/stores/Users/UserStore'

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],
    currentConversation: null,
    messages: [],
    loadingMessages: false,
    socket: null,
  }),

  actions: {
    // --- SOCKET INIT ---
    initSocket() {
      if (this.socket) return;
      const userStore = useUserStore();

      this.socket = io('http://localhost:3000', {
        withCredentials: true,
      });

      // Register userId with server
      this.socket.emit('register', userStore.user.id);

      // Listen for incoming messages
      this.socket.on('new-message', (msg) => {
        if (msg.conversationId === this.currentConversation?.id) {
          this.messages.push(msg);
        }
        // Optionally update last message in sidebar
        const convo = this.conversations.find(c => c.id === msg.conversationId);
        if (convo) convo.lastMessage = msg;
      });

      // Listen for new conversation events
      this.socket.on('new-conversation', (convo) => {
        this.conversations.push(convo);
      });
    },

    // --- CONVERSATIONS ---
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
        this.conversations.push(data);
        this.socket?.emit('joinConversation', data.id);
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

        this.conversations = this.conversations.filter(c => c.id !== conversationId);

        if (this.currentConversation?.id === conversationId) {
          this.currentConversation = null;
          this.messages = [];
        }

        this.socket?.emit('leaveConversation', conversationId);
      } catch (err) {
        console.error('Error leaving group:', err);
      }
    },

    // --- MESSAGES ---
    async openConversation(convo) {
      try {
        this.currentConversation = convo;
        this.loadingMessages = true;

        // Join socket room
        this.socket?.emit('joinConversation', convo.id);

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

        // Also emit via socket
        this.socket?.emit('sendMessage', data);
      } catch (err) {
        console.error('Error sending message:', err);
      }
    }
  }
});

import { defineStore } from 'pinia';
import ChatService from '@/services/ChatService';
import { io } from 'socket.io-client';
import { useUserStore } from '@/stores/Users/UserStore';

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],   // all groups + private
    groups: [],
    privateChats: [],
    currentConversation: null,
    messages: [],
    socket: null,
    loadingMessages: false,
  }),

  actions: {
    // --- SOCKET INIT ---
    initSocket() {
      if (this.socket) return;
      const userStore = useUserStore();

      this.socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
        withCredentials: true,
      });

      this.socket.emit('register', userStore.user.id);

      // Incoming message
      this.socket.on('newMessage', (msg) => {
        if (!msg?.conversationKey) return;

        // Push into open chat
        if (this.currentConversation?.conversationKey === msg.conversationKey) {
          if (!this.messages.find(m => m.id === msg.id)) {
            this.messages.push(msg);
          }
        }

        // Update lastMessage in list
        const convo = this.conversations.find(c => c.conversationKey === msg.conversationKey);
        if (convo) {
          convo.lastMessage = msg;
          this.conversations = [
            convo,
            ...this.conversations.filter(c => c.conversationKey !== convo.conversationKey)
          ];
        }
      });

      // New conversation created
      this.socket.on('newConversation', (convo) => {
        if (!convo?.conversationKey) return;
        if (!this.conversations.find(c => c.conversationKey === convo.conversationKey)) {
          this.conversations.unshift(convo);
        }
      });
    },

    // --- CONVERSATIONS ---
    async fetchConversations() {
      try {
        const { groups, privateChats } = await ChatService.getUserConversations();
        this.groups = groups || [];
        this.privateChats = privateChats || [];
        this.conversations = [...this.groups, ...this.privateChats];

        // Sort by last message timestamp
        this.conversations.sort((a, b) => {
          const ta = a.lastMessage?.createdAt ? new Date(a.lastMessage.createdAt).getTime() : 0;
          const tb = b.lastMessage?.createdAt ? new Date(b.lastMessage.createdAt).getTime() : 0;
          return tb - ta;
        });
      } catch (err) {
        console.error('Error fetching conversations:', err);
      }
    },

    async startConversation(payload) {
      try {
        const convo = await ChatService.startConversation(payload);
        if (!convo?.conversationKey) return null;

        this.conversations.unshift(convo);
        if (convo.type === 'group') this.groups.unshift(convo);
        else this.privateChats.unshift(convo);

        this.socket?.emit('joinChat', { conversationKey: convo.conversationKey });
        return convo;
      } catch (err) {
        console.error('Error starting conversation:', err);
      }
    },

    async addToGroup(payload) {
      try {
        return await ChatService.addToGroup(payload);
      } catch (err) {
        console.error('Error adding to group:', err);
      }
    },

    async leaveGroup(groupId) {
      try {
        await ChatService.leaveGroup(groupId);

        this.groups = this.groups.filter(g => g.id !== groupId);
        this.conversations = this.conversations.filter(
          c => !(c.type === 'group' && c.id === groupId)
        );

        if (this.currentConversation?.type === 'group' && this.currentConversation.id === groupId) {
          this.socket?.emit('leaveChat', { conversationKey: this.currentConversation.conversationKey });
          this.currentConversation = null;
          this.messages = [];
        }
      } catch (err) {
        console.error('Error leaving group:', err);
      }
    },

    // --- MESSAGES ---
    async openConversation(convo) {
      try {
        this.currentConversation = convo;
        this.loadingMessages = true;

        if (convo?.conversationKey) {
          this.socket?.emit('joinChat', { conversationKey: convo.conversationKey });
        }

        const messages = await ChatService.getMessages(convo.id, convo.type);
        this.messages = messages || [];
      } catch (err) {
        console.error('Error opening conversation:', err);
      } finally {
        this.loadingMessages = false;
      }
    },

    async closeCurrentConversation() {
      if (!this.currentConversation) return;
      this.socket?.emit('leaveChat', { conversationKey: this.currentConversation.conversationKey });
      this.currentConversation = null;
      this.messages = [];
    },

    async sendMessage(content) {
      if (!this.currentConversation) return;
      try {
        const payload =
          this.currentConversation.type === 'group'
            ? { groupId: this.currentConversation.id, content }
            : { receiverId: this.currentConversation.id, content };

        const msg = await ChatService.sendMessage(payload);
        if (!msg) return;

        if (!this.messages.find(m => m.id === msg.id)) {
          this.messages.push(msg);
        }

        const convo = this.conversations.find(c => c.conversationKey === msg.conversationKey);
        if (convo) {
          convo.lastMessage = msg;
          this.conversations = [
            convo,
            ...this.conversations.filter(c => c.conversationKey !== convo.conversationKey)
          ];
        }
      } catch (err) {
        console.error('Error sending message:', err);
      }
    }
  }
});

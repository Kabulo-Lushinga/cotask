<template>
  <!-- Mobile Header -->
  <div class="md:hidden absolute text-black flex justify-between items-center">
    <button @click="isOpen = !isOpen" class="text-white">
      <span class="material-icons-outlined text-slate-700 p-2 top-0 text-4xl">menu</span>
    </button>
  </div>

<!-- Overlay (only on mobile) -->
<div
  v-if="isOpen && !isDesktop"
  class="fixed inset-0 bg-black bg-opacity-40 z-40"
  @click="isOpen = false"
></div>

  <!-- Sidebar -->
<transition name="slide">
  <aside
    v-if="isOpen || isDesktop"
    class="fixed md:static z-50 top-0 left-0 h-full w-56 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out" 
    :class="isOpen || isDesktop ? 'translate-x-0' : '-translate-x-full md:translate-x-0'"
  >
    <!-- App Name + Close Button -->
    <div class="p-6 border-b border-slate-700 flex items-center justify-between">
      <h1 class="text-xl font-bold tracking-wide">CoTask</h1>
      <!-- Close icon (only on mobile) -->
      <button v-if="!isDesktop" @click="isOpen = false" class="text-white hover:text-blue-400">
        <span class="material-icons-outlined">close</span>
      </button>
    </div>
      <!-- User Info -->
      <div class="p-4 border-b border-slate-700 flex items-center gap-3">
        <img
          :src="avatar"
          alt="User Avatar"
          class="w-10 h-10 rounded-full object-cover border border-slate-700"
        />
        <div>
          <p class="font-semibold text-white text-sm">{{ username }}</p>
          <p class="text-blue-400 text-xs capitalize">{{ role }}</p>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="mt-4">
        <ul class="space-y-1">
          <li v-for="item in navLinks" :key="item.name">
          <router-link
            :to="item.path"
            class="relative flex items-center px-6 py-2 text-sm rounded transition hover:bg-slate-800"
            :class="isActive(item.path) ? 'bg-slate-700 font-semibold text-white' : 'text-white/90'"
            @click="handleCloseOnMobile"
          >
  <!-- Icon with optional badge -->
      <span class="relative mr-3 flex items-center">
        <span class="material-icons-outlined text-base">
          {{ item.icon }}
        </span>
        <span
          v-if="item.name === 'Notifications' && notificationStore.unreadCount > 0"
          class="absolute -top-1.5 -right-2 bg-red-500 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full z-20"
        >
          {{ notificationStore.unreadCount > 99 ? '99+' : notificationStore.unreadCount }}
        </span>
      </span>

      <span>{{ item.name }}</span>
    </router-link>

          </li>
        </ul>
      </nav>

    <!-- Reports -->
    <div v-if="role === 'admin' || role === 'supervisor'" class="mt-6 px-6">
      <button
        @click="collapse.reports = !collapse.reports"
        class="w-full text-left flex items-center justify-between text-sm text-white/80 hover:text-white">
        <span><span class="material-icons-outlined text-sm mr-2">folder</span> Reports</span>
        <span class="material-icons-outlined text-xs">
          {{ collapse.reports ? 'expand_less' : 'expand_more' }}
        </span>
      </button>
      <transition name="fade">
        <ul v-if="collapse.reports" class="mt-2 ml-5 space-y-1 text-sm text-white/70">
          <li><router-link to="/admin/reports/weekly" class="hover:text-white ml-3 text-[11px]">Weekly</router-link></li>
          <li><router-link to="/admin/reports/monthly" class="hover:text-white ml-3 text-[11px]">Monthly</router-link></li>
        </ul>
      </transition>
    </div>

    <!-- Advanced Settings Section -->
    <div v-if="role !== 'guest'" class="mt-4 px-6">
      <button
        @click="collapse.advanced = !collapse.advanced"
        class="w-full text-left flex items-center justify-between text-sm text-white/80 hover:text-white">
        <span><span class="material-icons-outlined text-sm mr-2">settings</span> Advanced Settings</span>
        <span class="material-icons-outlined text-xs">
          {{ collapse.advanced ? 'expand_less' : 'expand_more' }}
        </span>
      </button>
      <transition name="fade">
        <ul v-if="collapse.advanced" class="mt-2 ml-5 space-y-1 text-sm text-white/70">
          <li>
            <router-link to="/settings/account" class="hover:text-white ml-3 text-[11px]">Edit Name</router-link>
          </li>
        </ul>
      </transition>
    </div>

      <!-- Logout -->
      <div class="absolute bottom-4 px-6">
        <button
          @click="handleLogout"
          class="flex items-center text-red-400 font-bold text-[15px] hover:text-white hover:bg-red-800 px-3 py-2 rounded transition"
        >
          <span class="material-icons-outlined mr-2">logout</span> Logout
        </button>
      </div>
    </aside>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/Auth/AuthStore'
import { useNotificationStore } from '../../stores/Notifications/NotificationsStore'

const auth = useAuthStore()
const router = useRouter()
const route = useRoute()
const isOpen = ref(false)
const isDesktop = ref(window.innerWidth >= 768)
const collapse = ref({ reports: false })
const username = computed(() => auth.user?.name || 'User')
const role = computed(() => auth.user?.role || 'guest')
const avatar = computed(() =>
  'https://ui-avatars.com/api/?name=' + encodeURIComponent(username.value)
)
const handleResize = () => {
  isDesktop.value = window.innerWidth >= 768
  if (isDesktop.value) {
    isOpen.value = true // keep sidebar open on desktop
  } else {
    isOpen.value = false // hide sidebar on mobile
  }
}
onMounted(() => {
  window.addEventListener('resize', handleResize)
  handleResize()
})
onUnmounted(() => window.removeEventListener('resize', handleResize))

const handleCloseOnMobile = () => {
  if (!isDesktop.value) isOpen.value = false
}

const notificationStore = useNotificationStore()

onMounted(() => {
  notificationStore.fetchUnreadCount()
  notificationStore.initSocketListeners()
})

const handleLogout = () => {
  localStorage.clear()
  router.push('/login')
}

const isActive = (path) => route.path === path

const navLinks = computed(() => {
  switch (role.value) {
    case 'admin':
      return  [
        { name: 'Dashboard', path: '/admin', icon: 'dashboard' },
        { name: 'User Management', path: '/admin/users', icon: 'people' },
        { name: 'Task Management', path: '/admin/tasks/all', icon: 'task' },
        { name: 'Reports', path: '/admin/reports', icon: 'folder' },
        { name: 'Messages', path: 'admin/messages', icon: 'chat' },
        { name: 'Audit Logs', path: '/admin/audit-logs', icon: 'history' },
        { name: 'Admin Notifications', path: '/admin/notifications', icon: 'notifications' },
      ]
          case 'supervisor':
            return [
        { name: 'Dashboard', path: '/supervisor', icon: 'dashboard' },
        { name: 'Team Tasks', path: '/supervisor/tasks/supervised', icon: 'assignment' },
        { name: 'Team Members', path: '/supervisor/team', icon: 'groups' },
        { name: 'Reports', path: '/supervisor/reports', icon: 'bar_chart' },
        { name: 'Messages', path: '/supervisor/messages', icon: 'chat' },
        { name: 'Supervisor Notifications', path: '/supervisor/notifications', icon: 'notifications' },
      ]

          case 'employee':
            return [
        { name: 'Dashboard', path: '/employee', icon: 'dashboard' },
        { name: 'My Tasks', path: '/employee/tasks/my', icon: 'check_circle' },
        { name: 'Messages', path: '/employee/messages', icon: 'chat' },
        { name: 'Notifications', path: '/employee/notifications', icon: 'notifications' },
      ]

    default:
      return []
  }
})
</script>

<style scoped>
.material-icons-outlined {
  font-family: 'Material Icons Outlined';
}
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from {
  transform: translateX(-100%);
}
.slide-leave-to {
  transform: translateX(-100%);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

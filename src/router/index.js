import { createRouter, createWebHistory } from 'vue-router'

// Public views
import About from '../views/About.vue'
import Login from '../views/Auth/Login.vue'
import Register from '../views/Auth/Register.vue'
import UserManagement from '../views/UserManagement/UserManagement.vue'
import AllTasks from '../views/TaskManagement/AllTasks.vue'
import SupervisorTasks from '../views/TaskManagement/SupervisorTasks.vue'
import MyTasks from '../views/TaskManagement/MyTasks.vue'
import Notifications from '../views/Notifications/Notifications.vue'
import NotificationDetail from '../views/Notifications/NotificationDetail.vue'
import CreateUser from '../views/UserManagement/CreateUser.vue'
import Settings from '../views/Settings/AdvancedSettings.vue'

// Dashboards
import AdminDashboard from '../views/Dashboard/AdminDashboard.vue'
import SupervisorDashboard from '../views/Dashboard/SupervisorDashboard.vue'
import EmployeeDashboard from '../views/Dashboard/EmployeeDashboard.vue'

// Messages (role-specific views)
import Messages from '../views/Chats/ChatView.vue'

const routes = [
  { path: '/', name: 'Login', component: Login, meta: { guestOnly: true } },
  { path: '/about', name: 'About', component: About },
  { path: '/login', redirect: '/' },
  { path: '/register', name: 'Register', component: Register, meta: { guestOnly: true } },

  // Users / Tasks
  { path: '/admin/users', name: 'UserManagement', component: UserManagement, meta: { requiresAuth: true, allowedRoles: ['admin']} },
  { path: '/admin/users/create', name: 'CreateUser', component: CreateUser, meta: { requiresAuth: true, allowedRoles: ['admin']} },
  { path: '/admin/tasks/all', name: 'AllTasks', component: AllTasks, meta: { requiresAuth: true, allowedRoles: ['admin'] }},
  { path: '/supervisor/tasks/supervised', name: 'SupervisorTasks', component: SupervisorTasks, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},
  { path: '/employee/tasks/my', name: 'MyTasks', component: MyTasks, meta: { requiresAuth: true, allowedRoles: ['employee'] }},

  // Notifications
  { path: '/admin/notifications', name: 'Admin Notifications', component: Notifications, meta: { requiresAuth: true, allowedRoles: ['admin'] }},
  { path: '/supervisor/notifications', name: 'Supervisor Notifications', component: Notifications, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},
  { path: '/employee/notifications', name: 'Notifications', component: Notifications, meta: { requiresAuth: true, allowedRoles: ['employee'] }},
  { path: '/admin/notifications/:id', name: 'AdminNotificationDetail', component: NotificationDetail, meta: { requiresAuth: true, allowedRoles: ['admin'] }},
  { path: '/supervisor/notifications/:id', name: 'SupervisorNotificationDetail', component: NotificationDetail, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},
  { path: '/employee/notifications/:id', name: 'EmployeeNotificationDetail', component: NotificationDetail, meta: { requiresAuth: true, allowedRoles: ['employee'] }},

  // Dashboards
  { path: '/admin', name: 'AdminDashboard', component: AdminDashboard, meta: { requiresAuth: true, allowedRoles: ['admin'] }},
  { path: '/supervisor', name: 'SupervisorDashboard', component: SupervisorDashboard, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},
  { path: '/employee', name: 'EmployeeDashboard', component: EmployeeDashboard, meta: { requiresAuth: true, allowedRoles: ['employee'] }},

 // Centralized Messages route
  { path: '/admin/messages', component: Messages, meta: { requiresAuth: true, allowedRoles: ['admin'] }},
  { path: '/admin/messages/:id', component: Messages, meta: { requiresAuth: true, allowedRoles: ['admin'] }},

  { path: '/supervisor/messages', component: Messages, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},
  { path: '/supervisor/messages/:id', component: Messages, meta: { requiresAuth: true, allowedRoles: ['supervisor'] }},

  { path: '/employee/messages', component: Messages, meta: { requiresAuth: true, allowedRoles: ['employee'] }},
  { path: '/employee/messages/:id', component: Messages, meta: { requiresAuth: true, allowedRoles: ['employee'] }},

  // Settings
  { path: '/settings/account', name: 'Settings', component: Settings, meta: { requiresAuth: true, allowedRoles: ['admin','supervisor','employee'] }},

  // Catch-all
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Guards
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  let role = null
  try {
    const user = JSON.parse(localStorage.getItem('user'))
    role = user?.role
  } catch (e) {
    console.warn('Failed to parse user from localStorage', e)
  }

  if (to.meta.requiresAuth && !token) {
    return next('/login')
  }

  if (to.meta.allowedRoles && !to.meta.allowedRoles.includes(role)) {
    if (role === 'admin') return next('/admin')
    if (role === 'supervisor') return next('/supervisor')
    if (role === 'employee') return next('/employee')
    return next('/login')
  }

  if (to.meta.guestOnly && token) {
    if (role === 'admin') return next('/admin')
    if (role === 'supervisor') return next('/supervisor')
    if (role === 'employee') return next('/employee')
  }

  next()
})

export default router

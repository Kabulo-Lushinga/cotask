import { createRouter, createWebHistory } from 'vue-router'

// Public views
import About from '../views/About.vue'
import Login from '../views/Auth/Login.vue'
import Register from '../views/Auth/Register.vue'
import UserManagement from '../views/UserManagement/UserManagement.vue'
import CreateUser from '../views/UserManagement/CreateUser.vue'
import Settings from '../views/Settings/AdvancedSettings.vue'

// Dashboards
import AdminDashboard from '../views/Dashboard/AdminDashboard.vue'
import SupervisorDashboard from '../views/Dashboard/SupervisorDashboard.vue'
import EmployeeDashboard from '../views/Dashboard/EmployeeDashboard.vue'

const routes = [
  { path: '/', name: 'Login', component: Login, meta: { guestOnly: true } },
  { path: '/about', name: 'About', component: About },
  { path: '/login', redirect: '/' },
  { path: '/register', name: 'Register', component: Register, meta: { guestOnly: true } },
  { path: '/admin/users', name: 'UserManagement', component: UserManagement, meta: { requiresAuth: true, role: 'admin' },},
  { path: '/admin/users/create', name: 'CreateUser', component: CreateUser, meta: { requiresAuth: true, role: 'admin' },},
  // Admin
  {
    path: '/admin',
    name: 'AdminDashboard',
    component: AdminDashboard,
    meta: { requiresAuth: true, role: 'admin' },
  },

  // Supervisor
  {
    path: '/supervisor',
    name: 'SupervisorDashboard',
    component: SupervisorDashboard,
    meta: { requiresAuth: true, role: 'supervisor' },
  },

  // Employee
  {
    path: '/employee',
    name: 'EmployeeDashboard',
    component: EmployeeDashboard,
    meta: { requiresAuth: true, role: 'employee' },
  },

  // Settings
  {
    path: '/settings/account',
    name: 'Settings',
    component: Settings,
    meta: { requiresAuth: true },
  },

  // Catch-all 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
let role = null
  // Attempt to parse user role from localStorage
try {
  const user = JSON.parse(localStorage.getItem('user'))
  role = user?.role
} catch (e) {
  console.warn('Failed to parse user from localStorage', e)
}

  // If route requires auth but no token
  if (to.meta.requiresAuth && !token) {
    return next('/login')
  }

  // If route has a specific role but user doesn't match
  if (to.meta.role && role !== to.meta.role) {
    // Redirect to correct dashboard
    if (role === 'admin') return next('/admin')
    if (role === 'supervisor') return next('/supervisor')
    if (role === 'employee') return next('/employee')
    return next('/login')
  }

//   // If logged in and trying to access login/register
  if (to.meta.guestOnly && token) {
    if (role === 'admin') return next('/admin')
    if (role === 'supervisor') return next('/supervisor')
    if (role === 'employee') return next('/employee')
  }

  next()
})

export default router

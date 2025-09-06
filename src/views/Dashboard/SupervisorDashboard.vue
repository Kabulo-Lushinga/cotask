<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div class="flex-1 flex flex-col">
      <Topbar />
      <main class="pt-12 p-3 md:p-6 overflow-auto">
        <h1 class="text-2xl font-bold text-gray-800 mb-4">Supervisor Dashboard</h1>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">My Team</p>
            <p class="text-3xl font-bold text-slate-800">12 Employees</p>
          </div>
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Pending Tasks</p>
            <p class="text-3xl font-bold text-yellow-600">9</p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import Sidebar from '../../components/Navigation/Sidebar.vue'
// import Topbar from '@/components/Navigation/Topbar.vue'
</script>

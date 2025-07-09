<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div class="flex-1 flex flex-col">
      <Topbar />
      <main class="p-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Total Employees</p>
            <p class="text-3xl font-bold text-slate-800">48</p>
          </div>
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Tasks Assigned</p>
            <p class="text-3xl font-bold text-slate-800">150</p>
          </div>
          <div class="bg-white border shadow p-6 rounded-lg">
            <p class="text-sm text-gray-500">Reports Submitted</p>
            <p class="text-3xl font-bold text-slate-800">32</p>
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

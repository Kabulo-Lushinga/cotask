<template>
  <div class="flex h-screen bg-gray-50">
    <Sidebar />
    <div class="flex-1 flex flex-col">
      <Topbar />
      <main class="p-6">
        <h1 class="text-2xl font-bold text-gray-800 mb-4">My Tasks</h1>

        <div class="grid grid-cols-1 gap-4">
          <div class="bg-white border p-4 shadow rounded">
            <h2 class="font-semibold text-slate-800">Fix login bug</h2>
            <p class="text-sm text-gray-600">Status: In Progress</p>
          </div>
          <div class="bg-white border p-4 shadow rounded">
            <h2 class="font-semibold text-slate-800">Update documentation</h2>
            <p class="text-sm text-gray-600">Status: Completed</p>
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

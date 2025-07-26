<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar class="w-64 bg-white border-r" />

    <!-- Main Content Area -->
    <div class="flex-1 overflow-y-auto p-6">
      <h2 class="text-xl font-bold text-gray-800 mb-2">All Tasks</h2>

      <!-- Search & Controls -->
      <div class="flex flex-col sm:flex-row justify-between items-center gap-4 mb-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by title or description"
          class="w-full sm:w-1/2 px-4 py-2 text-sm border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"/>
     
       <!-- Button to open modal -->
        <button
        @click="showForm = true"
        class="bg-blue-700 font-bold text-sm text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        Assign New Task
        </button>
        
        <!-- Modal with TaskForm -->
        <div
        v-if="showForm"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">

        <div class="bg-white rounded-lg shadow-lg w-full max-w-lg p-1 relative">

        <!-- Close Button -->
        <button
        @click="showForm = false"
        class="absolute top-2 right-2 text-gray-600 hover:text-gray-800 text-xl">
        &times;
        </button>
        
        <div class="justify-center text-center">
        <h3 class="text-lg mt-[6px] font-semibold">Assign New Task</h3>
        </div>

        <!-- Reusable TaskForm -->
            <TaskForm @close="showForm = false" />
        </div>
        </div>
      </div>

      <!-- Task Table -->
      <div v-if="tasks.length" class="overflow-x-auto bg-white rounded-lg shadow-md">
        <table class="min-w-full text-left text-sm">
          <thead class="bg-gray-100">
            <tr>
              <th class="px-4 py-3">Title</th>
              <th class="px-4 py-3">Description</th>
              <th class="px-4 py-3">Assigned To</th>
              <th class="px-4 py-3">Due Date</th>
              <th class="px-4 py-3">Status</th>
              <th class="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="task in tasks"
              :key="task.id"
              class="border-t hover:bg-gray-50 transition"
            >
              <td class="px-4 py-2 font-medium">{{ task.title }}</td>
              <td class="px-4 py-2">{{ task.description }}</td>
              <td class="px-4 py-2">{{ task.assigned_to }}</td>
              <td class="px-4 py-2">{{ formatDate(task.due_date) }}</td>
              <td class="px-4 py-2">
                <span
                  :class="[
                    'px-2 py-1 rounded text-xs',
                    task.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-700 text-yellow-100'
                  ]"
                >
                  {{ task.completed ? 'Completed' : 'Pending' }}
                </span>
              </td>
              <td class="px-4 py-2">
                <button
                  @click="deleteTask(task.id)"
                  class="text-red-700 hover:underline text-xs"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-else class="text-gray-500 text-center mt-8">
        No tasks found.
      </div>

      <!-- Pagination -->
      <div class="flex justify-center mt-6 space-x-2">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="text-xs px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
        >
          Prev
        </button>
        <span class="text-xs pt-1">Page {{ currentPage }} of {{ totalPages }}</span>
        <button
          @click="nextPage"
          :disabled="currentPage === totalPages"
          class="text-xs px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted } from 'vue'
import Sidebar from '../../components/Navigation/Sidebar.vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import TaskForm from '../../components/Tasks/TaskForm.vue'

const taskStore = useTaskStore()
const showForm = ref(false)
const emit = defineEmits(['close'])
// const formatDate = date => new Date(date).toLocaleDateString()


const searchQuery = ref('')
const currentPage = ref(1)

const fetchTasks = async () => {
  try {
    await taskStore.fetchTasks({ page: currentPage.value, search: searchQuery.value })
  } 
  catch (err) {
    // toast.error('Failed to load tasks')
    console.error('Failed to fetch tasks')
  }
}

const deleteTask = async (taskId) => {
  if (!confirm('Are you sure you want to delete this task?')) return

  try {
    await taskStore.deleteTask(taskId)
    // toast.success('Task deleted')
    fetchTasks()
  } catch (err) {
    // toast.error('Could not delete task')
    console.error('Could not delete task')
  }
}

const prevPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
    fetchTasks()
  }
}

const nextPage = () => {
  if (currentPage.value < taskStore.totalPages) {
    currentPage.value++
    fetchTasks()
  }
}

watch(searchQuery, () => {
  currentPage.value = 1
  fetchTasks()
})

onMounted(fetchTasks)

const tasks = computed(() => taskStore.tasks)
const totalPages = computed(() => taskStore.totalPages)

const formatDate = (dateStr) => new Date(dateStr).toLocaleDateString()
</script>

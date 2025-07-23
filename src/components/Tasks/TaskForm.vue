<template>
  <form @submit.prevent="submitTask" class="space-y-6 bg-white p-6 rounded-lg shadow max-w-2xl w-full">
    <!-- <h2 class="text-xl font-bold text-gray-800">Assign New Task</h2> -->

    <!-- Task Title -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
      <input
        v-model="form.title"
        type="text"
        placeholder="Enter task title"
        required
        class="w-full px-4 py-2 border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Description -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
      <textarea
        v-model="form.description"
        placeholder="Enter task description"
        required
        rows="3"
        class="w-full px-4 py-2 border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
      ></textarea>
    </div>

       <!-- Assign To -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Assign To</label>
      <select
        v-model="form.assigned_to"
        required
        class="w-full px-4 py-2 border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option disabled value="">-- Select team member --</option>
        <option v-for="user in teamMembers" :key="user.id" :value="user.id">
          {{ user.name }}
        </option>
      </select>
    </div>

    <!-- Due Date -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
      <input
        v-model="form.due_date"
        type="date"
        required
        class="w-full px-4 py-2 text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

 

    <!-- Submit Button -->
    <div>
      <button
        type="submit"
        class="w-full sm:w-auto bg-blue-600 text-sm text-white py-2 px-6 rounded-md hover:bg-blue-700 transition"
      >
        Assign Task
      </button>
    </div>
  </form>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import { useUserStore } from '../../stores/Users/UserStore'
import { useToast } from 'vue-toastification'

const emit = defineEmits(['close']) // 🔁\ Allow parent to listen for "close"

const form = ref({
  title: '',
  description: '',
  due_date: '',
  assigned_to: '',
})

const taskStore = useTaskStore()
const userStore = useUserStore()
const toast = useToast()


const teamMembers = ref([])

onMounted(async () => {
  await userStore.fetchUsers()
  teamMembers.value = userStore.users.filter((u) =>
    userStore.user.role === 'admin' || u.supervisor_id === userStore.user.id
  )
})

const submitTask = async () => {
  try {
    await taskStore.createTask(form.value)
    toast.success('Task assigned')
    form.value = { title: '', description: '', due_date: '', assigned_to: '' }
    emit('close') // 🔥 close modal on success
  } catch (err) {
    toast.error('Failed to assign task')
  }
}
</script>

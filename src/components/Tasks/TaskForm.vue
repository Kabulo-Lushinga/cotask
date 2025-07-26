<template>
  <form @submit.prevent="submitTask" class="space-y-6 bg-white p-6 rounded-lg max-w-2xl w-full" novalidate>

    <!-- Task Title -->
    <div>
      <label class="block text-sm mt-[-6px] mb-1 font-medium text-gray-700 ">Title</label>
      <input
        v-model="form.title"
        type="text"
        placeholder="Enter task title"
        required
        class="w-full px-2 py-2 mb-[-4px] border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        :class="{ 'border-red-700': !form.title && submitted }"/>
      <p v-if="!form.title && submitted" class="text-red-700 text-sm mt-1 mb-[-6px]">
        Title is required.
      </p>
    </div>

    <!-- Description -->
    <div>
      <label class="block text-sm mt-[-6px] mb-1 font-medium text-gray-700 ">Description</label>
      <textarea
        v-model="form.description"
        placeholder="Enter task description"
        required
        rows="3"
        class="w-full px-2 py-2 mb-[-6px] border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
         :class="{ 'border-red-700': !form.title && submitted }"
      ></textarea>
      <p v-if="!form.description && submitted" class="text-red-700 text-sm mt-0 mb-[-12px]">
        Description is required.
      </p>
    </div>

    <!-- Status (optional) -->
    <div>
      <label class="block text-sm mt-[-6px] mb-1 font-medium text-gray-700 ">Status</label>
      <select
        v-model="form.status"
        required
        class="w-full px-2 py-2 mb-[-4px] border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
         :class="{ 'border-red-700': !form.status && submitted }">
        <option disabled value="">-- Select status --</option>
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <!-- <option value="completed">Completed</option> -->
      </select>
       <p v-if="!form.description && submitted" class="text-red-700 text-sm mt-1">
        Please select the status.
      </p>
    </div>

    <!-- Assign To (Dropdown of Employee Names) -->
    <div>
      <label class="block text-sm mt-[-6px] font-medium text-gray-700 mb-1">Assign To</label>
      <select v-model="form.assigned_to" required class="input w-full px-2 py-2  mb-[-6px] border text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"  :class="{ 'border-red-700': !form.assigned_to && submitted }">
        <option disabled value=""> Select an employee </option>
        <option
          v-for="user in teamMembers"
          :key="user.id"
          :value="user.id"
        >
          {{ user.name }} ({{ user.email }})
        </option>
      </select>
      <p v-if="!form.description && submitted" class="text-red-700 text-sm mt-1">
            Please select an employee.
      </p>
    </div>

    <!-- Due Date -->
    <div>
      <label class="block text-sm mb-1 font-medium text-gray-700">Due Date</label>
      <input
        v-model="form.due_date"
        placeholder="dd/mm/yyyy"
        type="date"
        required
        class="w-full px-2 py-2 mb-[-6px] text-sm border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
         :class="{ 'border-red-700': !form.due_date && submitted }"/>
       <p v-if="!form.description && submitted" class="text-red-700 text-sm mt-1">
        Please add a due date.
      </p>
    </div>

    <!-- Submit Button -->
    <div class="flex justify-center">
      <button
        :disabled="loading"
        type="submit"
        class="w-full sm:w-auto bg-blue-600 text-sm text-white py-2 px-6 mb-[-12px] rounded-md hover:bg-blue-700 transition">
        <span v-if="loading">Assigning...</span>
        <span v-else>Assign Task</span>
      </button>
    </div>

  </form>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskStore } from '../../stores/Tasks/TaskStore'
import { useUserStore } from '../../stores/Users/UserStore'
import { useToast } from 'vue-toastification'

const emit = defineEmits(['close'])
const loading = ref(false)
// const toast = useToast()

const form = ref({
  title: '',
  description: '',
  due_date: '',
  assigned_to: '',
  status: 'pending'
})

const submitted = ref(false)

const taskStore = useTaskStore()
const userStore = useUserStore()
const teamMembers = ref([])

const getUserName = (id) => {
  const user = teamMembers.value.find(u => u.id === id)
  return user ? user.name : ''
}

onMounted(async () => {
  await userStore.fetchUsers()
  console.log('All users:', userStore.users)
  console.log('Logged in user:', userStore.user)

  // Admin can see everyone, supervisor only sees their team
  teamMembers.value = userStore.users.filter((u) =>
    userStore.user.role === 'admin' || u.supervisor_id === userStore.user.id
  )
  console.log('Filtered team members:', teamMembers.value)
})

const isFormValid = () => {
  return form.value.title && form.value.description && form.value.due_date && form.value.assigned_to
}

const submitTask = async () => {
  submitted.value = true

  if (!isFormValid()) {
    toast.error('Please fill in all required fields.')
    return
  }

  loading.value = true
  try {
    await taskStore.createTask(form.value)
    toast.success('Task assigned')
    form.value = {
      title: '',
      description: '',
      due_date: '',
      assigned_to: '',
      status: 'pending'
    }
    submitted.value = false
    emit('close')
  } catch (err) {
    toast.error(taskStore.error || 'Failed to assign task')
  } finally {
    loading.value = false
  }
}
</script>

c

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
  await taskStore.fetchTasks(currentPage.value, 10, searchQuery.value)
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

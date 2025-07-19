import { createApp } from 'vue'
import App from './App.vue'
import ToastPlugin from 'vue-toast-notification'
import router from './router'
import { createPinia } from 'pinia'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.use(ToastPlugin)
app.mount('#app')

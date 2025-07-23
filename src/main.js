import { createApp } from 'vue'
import App from './App.vue'
// import ToastPlugin from 'vue-toast-notification'

import Toast, { POSITION } from 'vue-toastification'
import router from './router'
import { createPinia } from 'pinia'
import './assets/main.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
// app.use(ToastPlugin)
app.use(Toast, {
  position: POSITION.BOTTOM_RIGHT,
  timeout: 5000,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: true,
  draggablePercent: 0.6,
  showCloseButtonOnHover: true,
  hideProgressBar: false,
  progress: 'bar',
})
app.mount('#app')

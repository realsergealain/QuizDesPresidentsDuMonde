import { createApp } from 'vue'
import Toast from 'vue-toastification'
import 'vue-toastification/dist/index.css'
import './style.css'
import App from './App.vue'

const app = createApp(App)

app.use(Toast, {
  closeButton: false,
  draggable: false,
  hideProgressBar: true,
  maxToasts: 1,
  newestOnTop: true,
  pauseOnFocusLoss: false,
  pauseOnHover: false,
  position: 'top-right',
  timeout: 1600,
  transition: 'Vue-Toastification__fade',
})

app.mount('#app')

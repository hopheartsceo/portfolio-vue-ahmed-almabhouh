import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import { MotionPlugin } from '@vueuse/motion'

const app = createApp(App)
app.use(MotionPlugin) // تفعيل الأنيميشن في كل الموقع
app.mount('#app')

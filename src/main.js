import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import './style.css' // si existe

const app = createApp(App)
app.use(createPinia())
app.mount('#app')
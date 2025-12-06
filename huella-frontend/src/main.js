// src/main.js
import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // <--- ¡Aseguramos que importe el router!

const app = createApp(App)

// ¡CRUCIAL! Esto le dice a la aplicación que use el sistema de rutas.
app.use(router)

app.mount('#app')
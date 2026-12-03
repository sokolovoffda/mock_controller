import { createApp } from 'vue'

import { App, pinia, router } from '@/app'

import '@/app/styles/main.css'

const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')

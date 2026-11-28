import { createApp } from 'vue'
import App from './App.vue'
import './site.css'
import './enhancements.css'
import './styles/refresh.css'
import './styles/mobile.css'
import router from './router'
import { revealDirective, interactiveDirective } from './motion'

createApp(App).use(router).directive('reveal', revealDirective).directive('interactive', interactiveDirective).mount('#app')

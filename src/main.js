import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

// 创建Vue应用
const app = createApp(App)

// 移动端事件处理优化
const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

// 阻止双击缩放
let lastTouchEnd = 0
document.addEventListener('touchend', function (event) {
  const now = Date.now()
  if (now - lastTouchEnd <= 300) {
    event.preventDefault()
  }
  lastTouchEnd = now
}, false)

// 阻止iOS Safari橡皮筋效果
document.body.addEventListener('touchmove', function (e) {
  if (e.target.tagName !== 'TEXTAREA' && e.target.tagName !== 'INPUT') {
    e.preventDefault()
  }
}, { passive: false })

// 挂载应用
app.mount('#app')

// 添加移动端类名
if (isMobile) {
  document.documentElement.classList.add('is-mobile')
}
<template>
  <div id="app" class="app">
    <Header :show-on-top-only="isProjectPage" />
    <component :is="currentComponent" />
  </div>
</template>

<script>
import Header from './components/Header.vue'
import Main from './components/Main.vue'
import Project from './components/Project.vue'
import Details from './components/Details.vue'
import About from './components/About.vue'
import News from './components/News.vue'
import Connect from './components/Connect.vue'
import Footer from './components/Footer.vue'

export default {
  name: 'App',
  components: {
    Header,
    Main,
    Project,
    Details,
    About,
    News,
    Connect,
    Footer
  },
  data() {
    return {
      currentRoute: 'home'
    }
  },
  computed: {
    currentComponent() {
      // 处理详情页路由 #/details/123
      if (this.currentRoute.startsWith('details/')) {
        return 'Details'
      }
      const routeMap = {
        'home': 'Main',
        'project': 'Project',
        'about': 'About',
        'news': 'News',
        'contact': 'Connect'
      }
      return routeMap[this.currentRoute] || 'Main'
    },
    // 判断当前是否为Project页面，用于控制Header显示行为
    isProjectPage() {
      return this.currentRoute === 'project'
    }
  },
  methods: {
    updateRoute() {
      const hash = window.location.hash
      if (hash.startsWith('#/')) {
        const route = hash.slice(2)
        // 处理详情页路由
        if (route.startsWith('details/')) {
          this.currentRoute = route
        } else {
          this.currentRoute = route || 'home'
        }
      } else {
        this.currentRoute = 'home'
      }
    }
  },
  mounted() {
    // 初始化路由
    this.updateRoute()
    // 监听 hash 变化
    window.addEventListener('hashchange', this.updateRoute)
  },
  beforeUnmount() {
    window.removeEventListener('hashchange', this.updateRoute)
  }
}
</script>

<style>
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow-x: hidden;
}

/* 确保移动端滚动平滑 */
html {
  scroll-behavior: smooth;
}

/* 移除移动端默认点击高亮 */
* {
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
}

/* 确保iOS Safari正确处理视口 */
@supports (-webkit-touch-callout: none) {
  .app {
    min-height: -webkit-fill-available;
  }
}

/* 防止文本缩放 */
body {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
}

/* 优化滚动性能 */
.app {
  -webkit-overflow-scrolling: touch;
}

/* 确保所有可点击区域足够大 */
@media (max-width: 768px) {
  button,
  a,
  [role="button"] {
    min-height: 44px;
    min-width: 44px;
  }
}
</style>
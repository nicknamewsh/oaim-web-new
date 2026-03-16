<template>
  <header class="header" :class="{ 'menu-open': isMenuOpen, 'scrolled': isScrolled }">
    <div class="header-content container d-flex justify-between align-center">
      <!-- 左侧品牌名称 -->
      <div class="brand" :class="{ 'image-load-error': imageLoadError }" @click="goToHome">
        <img 
          :src="brandImage" 
          class="brand-text" 
          alt="Brand"
          @error="handleImageError"
        />
        <!-- 备用文本 -->
        <div v-if="imageLoadError" class="brand-fallback">OAIM</div>
      </div>
      
      <!-- 桌面端导航栏 -->
      <nav class="desktop-nav">
        <ul class="nav-list d-flex align-center">
          <li 
            v-for="item in navItems" 
            :key="item.id" 
            class="nav-item"
            :class="{ 'active': activeItem === item.id }"
            @click="handleNavClick(item.id)"
          >
            {{ item.label }}
            <span v-if="item.badge" class="badge">{{ item.badge }}</span>
          </li>
        </ul>
      </nav>
      
      <!-- 移动端汉堡菜单按钮 -->
      <button 
        class="mobile-menu-toggle"
        :class="{ 'open': isMenuOpen }"
        @click="toggleMobileMenu"
        aria-label="导航菜单"
      >
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>
      
      <!-- 移动端导航菜单 -->
      <transition name="slide-down">
        <nav v-show="isMenuOpen" class="mobile-nav">
          <div class="mobile-nav-content">
            <ul class="mobile-nav-list">
              <li 
                v-for="item in navItems" 
                :key="item.id" 
                class="mobile-nav-item"
                :class="{ 'active': activeItem === item.id }"
                @click="handleMobileNavClick(item.id)"
              >
                {{ item.label }}
                <span v-if="item.badge" class="mobile-badge">{{ item.badge }}</span>
              </li>
            </ul>
          </div>
        </nav>
      </transition>
    </div>
  </header>
</template>

<script>
import brandImage from '@/assets/brand.svg';

export default {
  name: 'Header',
  props: {
    // 是否在滚动到顶部时才显示（用于Project页面）
    showOnTopOnly: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      brandImage: brandImage,
      imageLoadError: false,
      isMenuOpen: false,
      activeItem: 'home',
      isScrolled: false,
      navItems: [
        { id: 'project', label: '项目' },
        { id: 'about', label: '关于' },
        { id: 'news', label: '新闻' },
        { id: 'contact', label: '联系' }
      ]
    }
  },
  methods: {
    handleNavClick(itemId) {
      this.activeItem = itemId;
      this.navigateToPage(itemId);
      this.closeMobileMenu();
    },
    
    handleMobileNavClick(itemId) {
      this.activeItem = itemId;
      this.navigateToPage(itemId);
      this.closeMobileMenu();
    },
    
    // 页面跳转方法
    navigateToPage(pageId) {
      switch(pageId) {
        case 'home':
          // 首页逻辑（如果需要跳转到首页）
          // this.goToHome();
          // 跳转到项目页面
          window.location.hash = '#/Main';
          break;
        case 'project':
          // 跳转到项目页面
          window.location.hash = '#/project';
          break;
        case 'about':
          // 跳转到关于页面
          window.location.hash = '#/about';
          break;
        case 'news':
          // 跳转到新闻页面
          window.location.hash = '#/news';
          break;
        case 'contact':
          // 跳转到联系页面
          window.location.hash = '#/contact';
          break;
        default:
          console.warn('未知的页面ID:', pageId);
      }
    },
    
    toggleMobileMenu() {
      this.isMenuOpen = !this.isMenuOpen;
      // 防止body滚动
      document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    },
    
    closeMobileMenu() {
      this.isMenuOpen = false;
      document.body.style.overflow = '';
    },
    
    goToHome() {
      this.activeItem = 'home';
      window.location.hash = '#/';
      if (window.innerWidth <= 768) {
        this.closeMobileMenu();
      }
    },
    
    handleImageError() {
      console.error('Brand image failed to load');
      this.imageLoadError = true;
    },

    // 处理滚动事件
    handleScroll() {
      const currentScrollY = window.scrollY;
      // 判断是否滚动超过50px，添加样式效果
      this.isScrolled = currentScrollY > 50;
    },
    
    // 根据当前URL hash设置导航选中状态
    setActiveItemFromHash() {
      const hash = window.location.hash;
      if (hash.includes('/project')) {
        this.activeItem = 'project';
      } else if (hash.includes('/about')) {
        this.activeItem = 'about';
      } else if (hash.includes('/news')) {
        this.activeItem = 'news';
      } else if (hash.includes('/contact')) {
        this.activeItem = 'contact';
      } else if (hash === '#/' || hash === '') {
        this.activeItem = 'home';
      }
    }
  },
  mounted() {
    // 根据当前URL设置导航选中状态
    this.setActiveItemFromHash();
    
    // 监听窗口大小变化，自动关闭移动菜单
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        this.closeMobileMenu();
      }
    });
    
    // 点击外部关闭移动菜单
    document.addEventListener('click', (e) => {
      const header = this.$el;
      const isClickInside = header.contains(e.target);
      if (!isClickInside && this.isMenuOpen) {
        this.closeMobileMenu();
      }
    });

    // 监听滚动事件
    window.addEventListener('scroll', this.handleScroll);
    
    // 监听hash变化，更新导航选中状态
    window.addEventListener('hashchange', () => {
      this.setActiveItemFromHash();
    });
  },
  beforeUnmount() {
    document.body.style.overflow = '';
    window.removeEventListener('scroll', this.handleScroll);
  }
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background-color: transparent;
  padding: 0;
  transition: transform 0.3s ease-in-out, background-color 0.3s ease, backdrop-filter 0.3s ease;
}

.header.scrolled {
  background-color: rgba(255, 255, 255, 0.6);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.header-content {
  /* 上下间距保持原值，左右间距缩小为中等间距 */
  padding: var(--nav-side-padding) clamp(50px, 4vw, 60px);
}

.brand {
  cursor: pointer;
  z-index: 1001;
  position: relative;
}

.brand-text {
  height: 22px;
  width: auto;
  object-fit: contain;
  display: block;
}

.image-load-error .brand-text {
  display: none;
}

.image-load-error .brand-fallback {
  display: block;
}

.brand-fallback {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--color-primary);
  display: none; /* 默认隐藏 */
}

/* 桌面端导航样式 */
.desktop-nav {
  display: none;
}

.nav-list {
  list-style: none;
  gap: 2.5rem;
  flex-direction: row;
}

.nav-item {
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 0.95rem;
  font-weight: 400;
  color: #999;
  cursor: pointer;
  transition: color 0.3s ease;
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.5em;
}

.nav-item:hover {
  color: #333;
}

.nav-item.active {
  color: #000;
  font-weight: 400;
  font-size: 0.95rem;
}

.badge {
  background-color: var(--color-accent);
  color: white;
  font-size: 0.7rem;
  padding: 0.15rem 0.5rem;
  border-radius: 10px;
  font-weight: 600;
}

/* 移动端菜单按钮 */
.mobile-menu-toggle {
  width: 24px;
  height: 18px;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  z-index: 1001;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}

.mobile-menu-toggle:focus {
  outline: none;
}

.bar {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--color-primary);
  position: absolute;
  left: 0;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.bar:nth-child(1) {
  top: 0;
}

.bar:nth-child(2) {
  top: 8px;
}

.bar:nth-child(3) {
  top: 16px;
}

.mobile-menu-toggle.open .bar:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.mobile-menu-toggle.open .bar:nth-child(2) {
  opacity: 0;
}

.mobile-menu-toggle.open .bar:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* 移动端导航菜单 */
.mobile-nav {
  position: fixed;
  /* top 随 header 四边间距动态计算：logo高22px + 上下各一份间距 */
  top: calc(var(--nav-side-padding) * 2 + 22px);
  left: 0;
  right: 0;
  background-color: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  z-index: 999;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  max-height: calc(100vh - 60px);
  border-bottom: 1px solid var(--border-color);
}

.mobile-nav-content {
  padding: 1.5rem var(--spacing-mobile);
}

.mobile-nav-list {
  list-style: none;
}

.mobile-nav-item {
  padding: 1rem 0;
  font-size: 1.1rem;
  color: var(--color-secondary);
  border-bottom: 1px solid var(--border-color);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mobile-nav-item:last-child {
  border-bottom: none;
}

.mobile-nav-item.active {
  color: var(--color-primary);
  font-weight: 600;
}

.mobile-nav-item:hover {
  color: var(--color-primary);
}

.mobile-badge {
  background-color: var(--color-accent);
  color: white;
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 10px;
  font-weight: 600;
}

/* 过渡动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.slide-down-enter-from,
.slide-down-leave-to {
  transform: translateY(-10px);
  opacity: 0;
}

/* 响应式设计 */
@media (min-width: 769px) {
  .desktop-nav {
    display: block;
  }
  
  .mobile-menu-toggle,
  .mobile-nav {
    display: none;
  }
}

/* 笔记本小屏适配 (1024px-1280px) */
@media (max-width: 1280px) {
  .nav-list {
    gap: 1.5rem;
  }
  
  .nav-item {
    font-size: 0.9rem;
  }
}

/* 平板/小笔记本适配 (1024px) */
@media (max-width: 1024px) {
  .brand-text {
    height: 24px;
  }
  
  .nav-list {
    gap: 1.2rem;
  }
  
  .nav-item {
    font-size: 0.85rem;
  }
}

@media (max-width: 768px) {
  /* --nav-side-padding 已在 style.css 中切换为移动端值，四边间距自动调整 */
  .brand-text {
    height: 22px;
  }
}

@media (max-width: 480px) {
  .brand-text {
    height: 20px;
  }
  
  .mobile-nav-item {
    font-size: 1rem;
    padding: 0.85rem 0;
  }
}

/* 横屏优化 */
@media (max-height: 500px) and (orientation: landscape) {
  .mobile-nav {
    max-height: 80vh;
  }
}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .header {
    background-color: rgba(18, 18, 18, 0.98);
    border-bottom-color: #333;
  }
  
  /* .brand-text 在暗色模式下保持原样 */
  
  .nav-item {
    color: #bbb;
  }
  
  .nav-item:hover,
  .nav-item.active {
    color: #ffffff;
  }
  
  .bar {
    background-color: #ffffff;
  }
  
  .mobile-nav {
    background-color: rgba(18, 18, 18, 0.98);
    border-bottom-color: #333;
  }
  
  .mobile-nav-item {
    color: #bbb;
    border-bottom-color: #333;
  }
  
  .mobile-nav-item:hover,
  .mobile-nav-item.active {
    color: #ffffff;
  }
}
</style>
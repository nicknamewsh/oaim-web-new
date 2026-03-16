<template>
  <div class="about-page">
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>正在加载...</p>
    </div>

    <!-- 错误状态 -->
    <div v-else-if="error" class="error-state">
      <div class="error-icon">⚠️</div>
      <p>{{ error }}</p>
      <button class="retry-button" @click="loadAboutData">重新加载</button>
    </div>

    <!-- 内容区域 -->
    <template v-else>
      <!-- Hero 区域：全屏图片 + 关于我们标题 + 锚点 -->
      <section class="hero-section">
        <div class="hero-image-wrapper">
          <img :src="aboutData.intro.image" alt="About Image" class="hero-image" :class="{ 'animate': imageLoaded }" @load="onImageLoad" />
          <div class="hero-overlay">
            <div class="container">
              <div class="hero-content">
                <h1 class="hero-title">关于我们</h1>
                <!-- 锚点导航 -->
                <nav class="hero-anchors">
                  <a href="#about-us" class="hero-anchor-link" @click.prevent="scrollToSection('about-us')">关于我们</a>
                  <span class="anchor-divider">|</span>
                  <a href="#about-design" class="hero-anchor-link" @click.prevent="scrollToSection('about-design')">关于设计</a>
                  <span class="anchor-divider">|</span>
                  <a href="#awards" class="hero-anchor-link" @click.prevent="scrollToSection('awards')">获奖</a>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 关于我们文字区域 -->
      <section id="about-us" class="about-us-section">
        <div class="container">
          <h2 class="section-title">关于我们</h2>
          <div class="about-text-content">
            <p v-for="(paragraph, index) in aboutData.intro.aboutUsParagraphs" :key="index" class="about-paragraph">
              {{ paragraph }}
            </p>
          </div>
          <div class="section-divider"></div>
        </div>
      </section>

      <!-- 关于设计区域 -->
      <section id="about-design" class="about-design-section">
        <div class="container">
          <h2 class="section-title">关于设计</h2>
          <div class="about-text-content">
            <p v-for="(paragraph, index) in aboutData.intro.aboutDesignParagraphs" :key="index" class="about-paragraph">
              {{ paragraph }}
            </p>
          </div>
          <div class="section-divider"></div>
        </div>
      </section>

      <!-- 第二部分：奖项履历区域 -->
      <section id="awards" class="awards-section">
        <div class="container">
          <div class="awards-header">
            <h3 class="awards-title">{{ aboutData.awards.title }}</h3>
          </div>
          <div class="awards-list">
            <div v-for="(item, index) in aboutData.awards.items" :key="index" class="award-item">
              <div class="award-year">{{ item.year }}</div>
              <div class="award-name">{{ item.name }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 回到顶部按钮 -->
      <button v-show="showBackToTop" class="back-to-top" @click="scrollToTop" aria-label="回到顶部">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      </button>

      <!-- 版权组件 -->
      <Copyright />

    </template>
  </div>
</template>

<script>
import Copyright from './Copyright.vue'

export default {
  name: 'About',
  components: {
    Copyright
  },
  data() {
    return {
      loading: false,
      error: null,
      showBackToTop: false,
      imageLoaded: false,
      aboutData: {
        intro: {
          title: '关于我们',
          image: '',
          descriptions: [],
          aboutUsParagraphs: [],
          aboutDesignParagraphs: []
        },
        awards: {
          title: 'Awards',
          subtitle: '荣誉与认可',
          items: []
        },

      }
    }
  },
  mounted() {
    this.loadAboutData()
    this.initScrollListener()
  },
  beforeUnmount() {
    this.removeScrollListener()
  },
  methods: {
    async loadAboutData() {
      this.loading = true
      this.error = null

      try {
        // 模拟API请求 - 实际项目中替换为真实API
        const response = await this.fetchAboutData()
        this.aboutData = response.data
      } catch (err) {
        console.error('加载关于页面数据失败:', err)
        this.error = '数据加载失败，请稍后重试'
        // 使用默认数据作为后备
        this.loadDefaultData()
      } finally {
        this.loading = false
      }
    },

    // 滚动到指定锚点
    scrollToSection(sectionId) {
      const element = document.getElementById(sectionId)
      if (element) {
        const headerOffset = 140 // Header高度 + 锚点导航高度
        const elementPosition = element.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        })
      }
    },

    // 初始化滚动监听
    initScrollListener() {
      this.handleScroll = () => {
        // 当滚动超过 500px 时显示回到顶部按钮
        this.showBackToTop = window.pageYOffset > 500
      }
      window.addEventListener('scroll', this.handleScroll, { passive: true })
    },

    // 移除滚动监听
    removeScrollListener() {
      if (this.handleScroll) {
        window.removeEventListener('scroll', this.handleScroll)
      }
    },

    // 回到顶部
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    },

    // 模拟API请求
    fetchAboutData() {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            data: this.getMockData()
          })
        }, 600)
      })
    },

    // 模拟数据 - 实际项目中从API获取
    getMockData() {
      return {
        intro: {
          title: '关于我们',
          image: 'https://picsum.photos/600/800?random=about',
          descriptions: [
            'OAIM是一家以用户体验为核心的创新设计工作室，OAIM致力于定义未来生活、工作、和交流方式的新产品，并且不断探索产品设计应用的可能性。OAIM倡导以设计思维解决问题，洞察产品背后用户真实的需求，系统化输出产品设计解决方案，最终实现企业品牌价值和产品商业价值的提升。',
            '我们不断地思考用户与产品之间的关系，并以用户角度出发，系统化思考产品设计，让用户体验到设计驱动下的真实产品感受。我们十分重视设计对用户传达的感性感受和理性下的产品体验，我们相信好的设计，带给用户的体验感是极其自然的，甚至忽略掉设计的存在。我们努力还原产品应该要存在的功能体验、形式、以及视觉呈现。我们没有固定的风格，但我们崇尚简约。我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为，使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们的生活，改变世界。'
          ],
          aboutUsParagraphs: [
            'OAIM是一家以用户体验为核心的创新设计工作室，2023年11月正式运营，OAIM致力于定义未来生活、工作、和交流方式的新产品，并且不断探索产品设计应用的可能性。',
            'OAIM倡导以用户思维＋设计思维相结合的方式提供产品设计解决方案，洞察产品背后真实的用户需求，系统化输出产品设计解决方案，最终实现企业品牌价值和产品商业价值的提升与突破。',
            'OAIM目前提供设计咨询、用户研究、工业设计、结构设计、包装设计、品牌标识设计、整合供应链资源等一整套设计服务；为我们的客户从前端产品定义，需求分析、产品设计到后端量产整个过程保驾护航。',
            'OAIM过去从文具、智能硬件和3C消费品、到医疗康复设备、健康生态系统到机器人和汽车都有所涉猎；工作室在过去的项目基础上开设了医疗赛道，专注医疗产品设计领域，我们非常熟悉医疗临床需求，在专业医疗、康复医疗、养老医疗领域设计过大量的产品案例，我们希望能够为医疗领域带去更好的设计和更好的产品体验。'
          ],
          aboutDesignParagraphs: [
            '我们不断地思考用户与产品之间的关系，并以用户角度出发，系统化思考产品设计，让用户体验到设计驱动下的真实产品感受。我们十分重视设计对用户传达的感性感受和理性下的产品体验，我们相信好的设计，带给用户的体验感是极其自然的，甚至忽略掉设计的存在。我们努力还原产品应该要存在的功能体验、形式、以及视觉呈现。',
            '我们没有固定的风格，但我们崇尚简约。我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为，使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们的生活，改变世界。'
          ]
        },
        awards: {
          title: '荣获奖项',
          items: [
            { year: '2025', name: '中国制造之美奖（Mei Award）' },
            { year: '2025', name: '入藏慕尼黑设计博物馆（Collection Die Neue Sammlung）' },
            { year: '2025', name: '紫金奖-创意创新奖(ZIJIN Award-Creative Innovation Award)' },
            { year: '2025', name: '紫金奖-优秀奖 (ZIJIN Award-Excellence Award)' },
            { year: '2025', name: '金芦苇工业设计奖入围 ( Goldreed Industrial Design Award)' },
            { year: '2025', name: 'iF Design Award' },
            { year: '2024', name: '中国制造之美奖（Mei Award）' },
            { year: '2024', name: '金芦苇工业设计奖入围( Goldreed Industrial Design Award)' },
            { year: '2024', name: 'Golden Pin Design Award' },
            { year: '2024', name: 'Kapok Design Awards' },
            { year: '2024', name: 'G-Mark Finalist（Good Design Award）' },
            { year: '2024', name: 'DNA Paris Design Awards' },
            { year: '2024', name: '日本コンセプトアートデザイン賞 （Silver）' },
            { year: '2024', name: 'G-CROSS （Excellent Guidance）' },
            { year: '2024', name: 'G-CROSS (Bronze x4  Gold x1)' },
            { year: '2024', name: 'European Product Design Award' },
            { year: '2023', name: '金芦苇工业设计奖入围并受邀参加金芦苇工业设计精品展 ( Goldreed Industrial Design Award)（The entry has been selected for the 4th GIDA Good Design Exhibition)' },
            { year: '2023', name: 'INNODESIGN PRIZE Global Innovative Design Competition' },
            { year: '2023', name: 'SHANGHAI DESIGN 100+' },
            { year: '2023', name: 'FA International Frontier Innovation Design Competition  x2' },
            { year: '2023', name: 'Britain International Creative Competition  x3' }
          ]
        },

      }
    },

    // 加载默认数据（当API请求失败时）
    loadDefaultData() {
      this.aboutData = this.getMockData()
    },

    // 图片加载完成回调
    onImageLoad() {
      // 使用 requestAnimationFrame 确保在下一帧添加动画类，避免浏览器优化导致动画不触发
      requestAnimationFrame(() => {
        this.imageLoaded = true
      })
    }
  }
}
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background-color: #ffffff;
}

/* 加载状态 */
.loading-state {
  text-align: center;
  padding: 100px 20px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  -webkit-animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); -webkit-transform: rotate(0deg); }
  100% { transform: rotate(360deg); -webkit-transform: rotate(360deg); }
}

@-webkit-keyframes spin {
  0% { -webkit-transform: rotate(0deg); }
  100% { -webkit-transform: rotate(360deg); }
}

/* 错误状态 */
.error-state {
  text-align: center;
  padding: 100px 20px;
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-button {
  margin-top: 1rem;
  padding: 0.75rem 2rem;
  background-color: #333;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.retry-button:hover {
  background-color: #555;
}

/* Hero 区域 */
.hero-section {
  position: relative;
  width: 100%;
  height: 100vh;
  min-height: 600px;
}

.hero-image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  opacity: 0;
}

.hero-image.animate {
  animation: kenBurns 8s ease-out forwards;
  -webkit-animation: kenBurns 8s ease-out forwards;
  opacity: 1;
}

@keyframes kenBurns {
  0% {
    transform: scale(1.1) translateY(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    transform: scale(1) translateY(-20px);
    opacity: 1;
  }
}

@-webkit-keyframes kenBurns {
  0% {
    -webkit-transform: scale(1.1) translateY(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  100% {
    -webkit-transform: scale(1) translateY(-20px);
    opacity: 1;
  }
}

.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to right, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 50%, rgba(0, 0, 0, 0.1) 100%);
  display: flex;
  align-items: center;
}

.hero-content {
  max-width: 600px;
  padding: 40px 0;
}

.hero-title {
  font-size: 3rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 2rem;
  letter-spacing: -0.02em;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
}

/* Hero 锚点导航 */
.hero-anchors {
  display: flex;
  align-items: center;
  gap: 16px;
}

.hero-anchor-link {
  font-size: 1.25rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  padding: 4px 8px;
  transition: all 0.3s ease;
  cursor: pointer;
}

.hero-anchor-link:hover {
  color: #ffffff;
  text-shadow: 0 0 10px rgba(255, 255, 255, 0.5);
}

.hero-anchors .anchor-divider {
  color: rgba(255, 255, 255, 0.5);
  font-weight: 300;
}

/* 关于我们文字区域 */
.about-us-section {
  padding: 80px 0 0 0;
  background-color: #ffffff;
}

.about-text-content {
  margin-top: 48px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.about-paragraph {
  font-size: 0.95rem;
  line-height: 1.9;
  color: var(--color-secondary, #666666);
  text-align: justify;
}

/* 关于设计区域 */
.about-design-section {
  padding: 80px 0 0 0;
  background-color: #ffffff;
}

/* 横线分隔符 - 与文字同宽 */
.section-divider {
  width: 100%;
  height: 1px;
  background-color: #e0e0e0;
  margin-top: 80px;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-primary, #000000);
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.section-title-small {
  font-size: 1.75rem;
}

.intro-descriptions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.intro-description {
  font-size: 1rem;
  line-height: 1.8;
  color: var(--color-secondary, #666666);
}



/* 第二部分：奖项履历区域 */
.awards-section {
  padding: 80px 0;
  background-color: #ffffff;
}

.awards-header {
  margin-bottom: 48px;
}

.awards-title {
  font-size: 2rem;
  font-weight: 600;
  color: var(--color-primary, #000000);
  letter-spacing: 0.05em;
}

.awards-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.award-item {
  display: flex;
  align-items: baseline;
  gap: 48px;
  font-size: 0.95rem;
  line-height: 1.6;
}

.award-year {
  flex: 0 0 60px;
  font-weight: 500;
  color: var(--color-primary, #000000);
}

.award-name {
  flex: 1;
  color: var(--color-secondary, #666666);
}

/* 回到顶部按钮 */
.back-to-top {
  position: fixed;
  bottom: 40px;
  right: 40px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background-color: #000000;
  border: 1px solid #000000;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  z-index: 99;
}

.back-to-top:hover {
  background-color: #333333;
  border-color: #333333;
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
}

.back-to-top svg {
  width: 24px;
  height: 24px;
  color: #ffffff;
}

/* 容器样式 */
.container {
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 var(--page-padding, 16px);
}

/* 响应式设计 - 笔记本小屏 */
@media (max-width: 1280px) {
  .hero-title {
    font-size: 2.75rem;
  }
  
  .hero-anchor-link {
    font-size: 1.15rem;
  }
  
  .section-title {
    font-size: 1.75rem;
  }
  
  .awards-title {
    font-size: 1.85rem;
  }
}

/* 响应式设计 - 平板 */
@media (max-width: 1024px) {
  .intro-content,
  .awards-content {
    gap: 32px;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-anchors {
    gap: 12px;
  }

  .hero-anchor-link {
    font-size: 1.1rem;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .about-us-section,
  .about-design-section {
    padding: 60px 0 0 0;
  }

  .section-divider {
    margin-top: 60px;
  }

  .about-text-content {
    margin-top: 36px;
    gap: 18px;
  }

  .about-paragraph {
    font-size: 0.9rem;
    line-height: 1.8;
  }

  .container {
    padding: 0 16px;
  }
}

/* 响应式设计 - 手机横屏/小平板 */
@media (max-width: 768px) {
  .about-page {
    padding-top: 60px;
  }

  .hero-section {
    height: auto;
    min-height: 500px;
  }

  .hero-title {
    font-size: 2rem;
  }

  .hero-anchors {
    gap: 10px;
  }

  .hero-anchor-link {
    font-size: 1rem;
    padding: 4px 6px;
  }

  .hero-anchors .anchor-divider {
    font-size: 0.85rem;
  }

  .about-us-section {
    padding: 48px 0 0 0;
  }

  .about-design-section {
    padding: 48px 0 0 0;
  }

  .section-divider {
    margin-top: 48px;
  }

  .about-text-content {
    margin-top: 28px;
    gap: 16px;
  }

  .about-paragraph {
    font-size: 0.9rem;
    line-height: 1.8;
  }

  .awards-section {
    padding: 60px 0;
  }

  .awards-header {
    margin-bottom: 36px;
  }

  .awards-title {
    font-size: 1.75rem;
  }

  .award-item {
    gap: 32px;
    font-size: 0.9rem;
  }

  .award-year {
    flex: 0 0 50px;
  }

  .intro-content {
    flex-direction: column;
    gap: 28px;
  }

  .intro-image {
    flex: 1;
    max-width: 100%;
  }

  .awards-content {
    flex-direction: column;
    gap: 24px;
  }

  .awards-left {
    flex: 1;
  }

  .section-title {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .section-title-small {
    font-size: 1.35rem;
  }

  .intro-description {
    font-size: 0.95rem;
    line-height: 1.7;
    margin-bottom: 1rem;
  }

  .timeline-item {
    gap: 16px;
    padding-bottom: 20px;
  }

  .timeline-year {
    flex: 0 0 50px;
    font-size: 0.95rem;
  }

  .container {
    padding: 0 12px;
  }

  .back-to-top {
    bottom: 20px;
    right: 20px;
    width: 44px;
    height: 44px;
    background-color: #000000;
    border-color: #000000;
  }

  .back-to-top:hover {
    background-color: #333333;
    border-color: #333333;
  }

  .back-to-top svg {
    width: 20px;
    height: 20px;
    color: #ffffff;
  }

}

/* 响应式设计 - 手机 */
@media (max-width: 480px) {
  .container {
    padding: 0 12px;
  }

  .hero-section {
    min-height: 400px;
  }

  .hero-content {
    padding: 20px 0;
  }

  .hero-title {
    font-size: 1.75rem;
    margin-bottom: 1.5rem;
  }

  .hero-anchors {
    gap: 8px;
  }

  .hero-anchor-link {
    font-size: 0.95rem;
    padding: 3px 5px;
  }

  .hero-anchors .anchor-divider {
    font-size: 0.8rem;
  }

  .about-us-section {
    padding: 40px 0 0 0;
  }

  .about-design-section {
    padding: 40px 0 0 0;
  }

  .section-divider {
    margin-top: 40px;
  }

  .about-text-content {
    margin-top: 24px;
    gap: 14px;
  }

  .about-paragraph {
    font-size: 0.85rem;
    line-height: 1.7;
  }

  .awards-section {
    padding: 40px 0;
  }

  .awards-header {
    margin-bottom: 28px;
  }

  .awards-title {
    font-size: 1.6rem;
  }

  .award-item {
    gap: 24px;
    font-size: 0.85rem;
  }

  .award-year {
    flex: 0 0 45px;
  }

  .section-title {
    font-size: 1.35rem;
  }

  .section-title-small {
    font-size: 1.25rem;
  }

  .subsection-title {
    font-size: 1.1rem;
  }

  .intro-description {
    margin-bottom: 0.75rem;
  }

  .intro-content,
  .awards-content {
    gap: 20px;
  }

}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .about-page {
    background-color: #1a1a1a;
  }

  .hero-anchors {
    border-top-color: rgba(255, 255, 255, 0.2);
  }
  
  .hero-anchor-link {
    color: rgba(255, 255, 255, 0.8);
  }
  
  .hero-anchor-link:hover {
    color: #ffffff;
  }
  
  .hero-anchors .anchor-divider {
    color: rgba(255, 255, 255, 0.4);
  }
  
  .about-us-section,
  .about-design-section {
    background-color: #1a1a1a;
  }

  .section-divider {
    background-color: #333;
  }
  
  .about-paragraph {
    color: #bbb;
  }
  
  .about-design-section {
    background-color: #1a1a1a;
    border-bottom-color: #333;
  }

  .awards-section {
    background-color: #1a1a1a;
  }

  .awards-title {
    color: #ffffff;
  }

  .award-year {
    color: #ffffff;
  }

  .award-name {
    color: #bbb;
  }

  .back-to-top {
    background-color: #000000;
    border-color: #000000;
  }

  .back-to-top:hover {
    background-color: #333333;
    border-color: #333333;
  }

  .back-to-top svg {
    color: #ffffff;
  }

}
</style>
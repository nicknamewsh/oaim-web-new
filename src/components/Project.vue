<template>
  <div class="project-page">
    <!-- 项目分类导航 -->
    <ProjectNavigation 
      :active-category="activeCategory" 
      @category-change="selectCategory" 
    />

    <!-- 项目内容展示区域 -->
    <div class="project-content">
      <div class="container">
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
          <div class="spinner"></div>
          <p>正在加载项目数据...</p>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="error" class="error-state">
          <div class="error-icon">⚠️</div>
          <p>{{ error }}</p>
          <button class="retry-button" @click="loadCategoryData(activeCategory)">
            重新加载
          </button>
        </div>

        <!-- 项目列表 -->
        <div v-else class="project-grid">
          <div 
            v-for="project in projects" 
            :key="project.id"
            class="project-card-wrapper"
          >
            <div 
              class="project-card"
              @mouseenter="showProjectInfo(project.id)"
              @mouseleave="hideProjectInfo(project.id)"
              @click="goToDetails(project.id)"
            >
              <div class="project-image">
                <img :src="project.imageUrl" :alt="project.title" loading="lazy">
                <div class="image-overlay"></div>
              </div>
              <div class="project-info" :class="{ 'visible': hoveredProject === project.id }">
                <h3 class="project-title">{{ project.title }}</h3>
                <p class="project-description">{{ project.description }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!loading && !error && projects.length === 0" class="empty-state">
          <div class="empty-icon">📁</div>
          <p>暂无项目数据</p>
        </div>
      </div>
    </div>

    <!-- 回到顶部按钮 -->
    <button 
      v-show="showBackToTop" 
      class="back-to-top"
      @click="scrollToTop"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M18 15l-6-6-6 6"/>
      </svg>
    </button>

    <!-- 版权信息 -->
    <Copyright />
  </div>
</template>

<script>
import ProjectNavigation from './ProjectNavigation.vue'
import Copyright from './Copyright.vue'

export default {
  name: 'Project',
  components: {
    ProjectNavigation,
    Copyright
  },
  data() {
    return {
      activeCategory: 'collection',
      // 项目数据
      projects: [],
      loading: false,
      error: null,
      hoveredProject: null,
      // API配置
      apiUrl: '/api/projects',
      // Header 可见状态
      headerVisible: true,
      lastScrollY: 0,
      // 回到顶部按钮显示状态
      showBackToTop: false,
      // 本地图片资源池
      localImages: [
        // { url: require('@/assets/detail-1.jpg'), alt: '详情图片1' },
        // { url: require('@/assets/detail-2.jpg'), alt: '详情图片2' },
        // { url: require('@/assets/detail-3.jpg'), alt: '详情图片3' },
        // { url: require('@/assets/detail-4.jpg'), alt: '详情图片4' },
        // { url: require('@/assets/detail-5.jpg'), alt: '详情图片5' },
        // { url: require('@/assets/detail-6.jpg'), alt: '详情图片6' },
        // { url: require('@/assets/detail-7.jpg'), alt: '详情图片7' },
        // { url: require('@/assets/detail-8.jpg'), alt: '详情图片8' },
        // { url: require('@/assets/detail-9.jpg'), alt: '详情图片9' },
        // { url: require('@/assets/detail-10.jpg'), alt: '详情图片10' },
        // { url: require('@/assets/detail-11.jpg'), alt: '详情图片11' },
        { url: require('@/assets/detail-12.jpg'), alt: '详情图片12' },
        { url: require('@/assets/detail-13.jpg'), alt: '详情图片13' },
        // { url: require('@/assets/detail-14.jpg'), alt: '详情图片14' },
        // { url: require('@/assets/detail-15.jpg'), alt: '详情图片15' },
        // { url: require('@/assets/detail-16.jpg'), alt: '详情图片16' }
      ]
    }
  },
  methods: {
    // 选择分类
    selectCategory(categoryId) {
      if (this.activeCategory !== categoryId) {
        this.activeCategory = categoryId;
        this.loadCategoryData(categoryId);
      }
    },

    // 加载分类数据
    async loadCategoryData(categoryId) {
      this.loading = true;
      this.error = null;
      this.projects = [];

      try {
        // 模拟API调用
        const response = await this.fetchProjectsByCategory(categoryId);
        this.projects = response.data;
      } catch (err) {
        console.error('加载项目数据失败:', err);
        this.error = '项目数据加载失败，请稍后重试';
      } finally {
        this.loading = false;
      }
    },

    // 模拟API调用 - 实际项目中替换为真实API
    fetchProjectsByCategory(categoryId) {
      return new Promise((resolve) => {
        setTimeout(() => {
          const mockData = this.generateMockProjects(categoryId);
          resolve({ data: mockData });
        }, 800); // 模拟网络延迟
      });
    },

    // 生成模拟项目数据
    generateMockProjects(categoryId) {
      const projectTemplates = {
        collection: [
          { id: 1, title: '现代家居收藏系列', description: '融合传统工艺与现代设计理念的家居作品集' },
          { id: 2, title: '艺术装置展览', description: '沉浸式艺术体验空间设计项目' },
          { id: 3, title: '北欧风家具系列', description: '简约自然的北欧风格家具设计' },
          { id: 4, title: '手工陶瓷艺术品', description: '传统工艺与现代美学的陶瓷作品' },
          { id: 5, title: '艺术摆件系列', description: '精致独特的艺术摆件设计' },
          { id: 6, title: '收藏级灯具', description: '兼具实用与收藏价值的灯具设计' }
        ],
        medical: [
          { id: 7, title: '医用设备界面设计', description: '人性化医疗设备用户界面优化方案' },
          { id: 8, title: '康复辅助器具', description: '智能化康复训练设备设计方案' },
          { id: 9, title: '便携式健康监测仪', description: '随身健康数据监测与分析设备' },
          { id: 10, title: '智能药盒设计', description: '提醒用药的智能药盒解决方案' }
        ],
        electronics: [
          { id: 11, title: '智能家居控制系统', description: '一体化家庭自动化解决方案' },
          { id: 12, title: '可穿戴设备设计', description: '时尚与功能完美结合的穿戴科技产品' },
          { id: 13, title: '无线充电器设计', description: '极简美学的无线充电解决方案' },
          { id: 14, title: '智能音箱外观', description: '融入家居环境的智能音箱设计' }
        ],
        fluid: [
          { id: 15, title: '流体动力学可视化', description: '复杂流体运动的数字模拟与展示' },
          { id: 16, title: '液体交互界面', description: '基于液体特性的创新用户交互设计' },
          { id: 17, title: '水景艺术装置', description: '流动水体的艺术化呈现设计' },
          { id: 18, title: '气泡灯设计', description: '利用气泡流动创造独特光影效果' }
        ],
        kitchen: [
          { id: 19, title: '模块化厨具系统', description: '灵活组合的现代化厨房用具解决方案' },
          { id: 20, title: '智能烹饪设备', description: 'AI辅助的精准烹饪控制设备' },
          { id: 21, title: '多功能料理机', description: '一机多用的厨房料理解决方案' },
          { id: 22, title: '环保餐具套装', description: '可降解材料的环保餐具设计' }
        ],
        stationery: [
          { id: 23, title: '极简文具套装', description: '简约而不简单的工作学习用品设计' },
          { id: 24, title: '创意笔记本系列', description: '激发创作灵感的个性化笔记本设计' },
          { id: 25, title: '人体工学笔具', description: '符合人体工学的书写工具设计' },
          { id: 26, title: '桌面收纳系统', description: '高效整洁的桌面整理方案' }
        ],
        brand: [
          { id: 27, title: '品牌形象重塑', description: '全方位品牌视觉识别系统升级' },
          { id: 28, title: '品牌包装设计', description: '环保可持续的品牌包装解决方案' },
          { id: 29, title: '企业VI系统设计', description: '完整的企业视觉识别系统规划' },
          { id: 30, title: '产品标签设计', description: '提升产品辨识度的标签设计方案' }
        ]
      };

      // 为每个项目添加本地图片
      const baseProjects = projectTemplates[categoryId] || [];
      const expandedProjects = [];

      // 随机打乱本地图片
      const shuffledImages = [...this.localImages].sort(() => 0.5 - Math.random());

      baseProjects.forEach((project, index) => {
        // 为每个基础项目生成2-3个变体
        for (let i = 0; i < 2 + Math.floor(Math.random() * 2); i++) {
          // 循环使用本地图片
          const imageIndex = (index * 3 + i) % shuffledImages.length;
          expandedProjects.push({
            ...project,
            id: project.id * 10 + i,
            title: `${project.title} ${String.fromCharCode(65 + i)}`,
            description: `${project.description} - 版本 ${String.fromCharCode(65 + i)}`,
            imageUrl: shuffledImages[imageIndex].url
          });
        }
      });

      return expandedProjects;
    },

    // 鼠标悬停事件
    showProjectInfo(projectId) {
      this.hoveredProject = projectId;
    },

    hideProjectInfo(projectId) {
      if (this.hoveredProject === projectId) {
        this.hoveredProject = null;
      }
    },

    // 跳转到详情页
    goToDetails(projectId) {
      window.location.hash = `#/details/${projectId}?category=${this.activeCategory}`;
    },

    // 处理滚动事件
    handleScroll() {
      const currentScrollY = window.scrollY;
      
      // 判断 Header 是否可见（与 Header.vue 逻辑保持一致）
      if (currentScrollY > this.lastScrollY && currentScrollY > 50) {
        // 向下滚动，Header 隐藏
        this.headerVisible = false;
      } else {
        // 向上滚动，Header 显示
        this.headerVisible = true;
      }
      
      // 显示/隐藏回到顶部按钮
      this.showBackToTop = currentScrollY > 300;
      
      this.lastScrollY = currentScrollY;
    },

    // 回到顶部
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  },

  mounted() {
    // 解析 URL 中的分类参数
    const hash = window.location.hash
    const categoryMatch = hash.match(/[?&]category=([^&]+)/)
    if (categoryMatch && categoryMatch[1]) {
      this.activeCategory = decodeURIComponent(categoryMatch[1])
    }
    // 组件挂载时加载分类数据
    this.loadCategoryData(this.activeCategory);
    
    // 监听滚动事件
    window.addEventListener('scroll', this.handleScroll);
  },

  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll);
  }
}
</script>

<style scoped>
.project-page {
  min-height: 100vh;
  padding: 0;
  background-color: #fafafa;
  padding-top: clamp(70px, 7vw, 95px); /* Header高度，确保内容在Header下方 */
}

/* 项目内容区域 */
.project-content {
  padding: 1.5rem 0 0rem;
  position: relative;
  z-index: 1;
}

/* 加载状态 */
.loading-state {
  text-align: center;
  padding: 4rem 0;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #333;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误状态 */
.error-state {
  text-align: center;
  padding: 4rem 0;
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

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 4rem 0;
  color: #999;
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

/* 项目网格布局 */
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 0.5rem;
  margin-top: -1rem;
}

/* 项目卡片包装器 - 用于承载缩放效果 */
.project-card-wrapper {
  padding: 5px;
}

/* 项目卡片 */
.project-card {
  background-color: white;
  overflow: hidden;
  position: relative;
  cursor: pointer;
}

/* 项目图片 */
.project-image {
  position: relative;
  width: 100%;
  aspect-ratio: 3 / 2;
  overflow: hidden;
  background-color: #f5f5f5;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  object-position: center;
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.project-card:hover .project-image img {
  opacity: 0.95;
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover .image-overlay {
  opacity: 1;
}

/* 项目信息 */
.project-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.5rem 1rem;
  color: white;
  opacity: 0;
  transform: translateY(7px);
  transition: all 0.3s ease;
  pointer-events: none;
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.project-info.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-title {
  font-size: 0.95rem;
  font-weight: 400;
  margin-bottom: 0.25rem;
}

.project-description {
  font-size: 0.95rem;
  line-height: 1;
  margin-bottom: 1rem;
  opacity: 0.9;
}

/* 回到顶部按钮 */
.back-to-top {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 50px;
  height: 50px;
  background-color: rgba(255, 255, 255, 0.7);
  color: #000;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
  z-index: 999;
}

.back-to-top:hover {
  background-color: rgba(255, 255, 255, 0.9);
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.back-to-top svg {
  width: 24px;
  height: 24px;
}

/* 响应式设计 */
/* 笔记本小屏适配 */
@media (max-width: 1280px) {
  .project-page {
    padding-top: 85px;
  }
}

/* 平板/小笔记本适配 */
@media (max-width: 1024px) {
  .project-page {
    padding-top: 75px;
  }
}

@media (min-width: 1400px) {
  .project-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

@media (min-width: 1200px) and (max-width: 1399px) {
  .project-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 768px) and (max-width: 1199px) {
  .project-grid {
    grid-template-columns: repeat(3, 1fr);
  }
  
  .category-tabs {
    justify-content: center;
  }
}

@media (max-width: 767px) {
  .project-grid {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .category-tabs {
    justify-content: center;
  }
  
  .category-tab {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
}

@media (max-width: 480px) {
  .project-grid {
    grid-template-columns: 1fr;
  }
  
  .project-info {
    padding: 1rem;
  }
  
  .project-title {
    margin-bottom: 0.2rem;
  }
}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .project-page {
    background-color: #1a1a1a;
  }
  
  .category-navigation {
    background-color: #2d2d2d;
  }
  
  .category-tab {
    border-color: #555;
    color: #ccc;
  }
  
  .category-tab:hover {
    border-color: #999;
    color: #fff;
  }
  
  .project-card {
    background-color: #2d2d2d;
  }
  
  .empty-state {
    color: #777;
  }
}
</style>
<template>
  <div class="details-page">
    <!-- 项目信息区域 -->
    <div class="info-section">
      <div class="container">
        <div class="info-content">
          <div class="project-meta">
            <div class="meta-item">
              <span class="meta-label">项目名称</span>
              <span class="meta-divider">|</span>
              <span class="meta-value">{{ projectTitle }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">合作企业</span>
              <span class="meta-divider">|</span>
              <span class="meta-value">{{ projectCompany }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">项目时间</span>
              <span class="meta-divider">|</span>
              <span class="meta-value">{{ projectTime }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">合作内容</span>
              <span class="meta-divider">|</span>
              <span class="meta-value">{{ projectContent }}</span>
            </div>
            <div class="meta-item">
              <span class="meta-label">图片</span>
              <span class="meta-divider">|</span>
              <span class="meta-value">{{ projectImageCredit }}</span>
            </div>
          </div>
          <!-- 项目介绍 -->
          <div class="project-intro">
            <p>{{ projectIntro }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- 图片展示区域 -->
    <div class="gallery-section">
      <div class="container">
        <div class="gallery-grid">
          <div
            v-for="(image, index) in displayImages"
            :key="index"
            class="gallery-item"
            :class="{ 'item-full': index % 3 === 0, 'item-half': index % 3 !== 0 }"
          >
            <div class="gallery-image-wrapper">
              <img
                :src="image.url"
                :alt="image.alt"
                class="gallery-image"
              />
              <div class="image-overlay">
                <span class="image-number">{{ String(index + 1).padStart(2, '0') }}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>

    <!-- 返回按钮区域 -->
    <div class="back-section">
      <div class="container">
        <button class="back-button" @click="goBack">
          返回项目列表
        </button>
      </div>
    </div>

    <!-- 版权组件 -->
    <Copyright />
  </div>
</template>

<script>
import Copyright from './Copyright.vue'

export default {
  name: 'Details',
  components: {
    Copyright
  },
  data() {
    return {
      projectId: null,
      projectTitle: '',
      projectDescription: '',
      projectTags: [],
      projectCompany: '',
      projectTime: '',
      projectContent: '',
      projectImageCredit: '',
      projectIntro: '',
      galleryImages: [],
      currentCategory: 'collection',
      // 本地图片资源池
      localImages: [
        { url: require('@/assets/detail-1.jpg'), alt: '详情图片1' },
        { url: require('@/assets/detail-2.jpg'), alt: '详情图片2' },
        { url: require('@/assets/detail-3.jpg'), alt: '详情图片3' },
        { url: require('@/assets/detail-4.jpg'), alt: '详情图片4' },
        { url: require('@/assets/detail-5.jpg'), alt: '详情图片5' },
        { url: require('@/assets/detail-6.jpg'), alt: '详情图片6' },
        { url: require('@/assets/detail-7.jpg'), alt: '详情图片7' },
        { url: require('@/assets/detail-8.jpg'), alt: '详情图片8' },
        { url: require('@/assets/detail-9.jpg'), alt: '详情图片9' },
        { url: require('@/assets/detail-10.jpg'), alt: '详情图片10' },
        { url: require('@/assets/detail-11.jpg'), alt: '详情图片11' },
        { url: require('@/assets/detail-12.jpg'), alt: '详情图片12' },
        { url: require('@/assets/detail-13.jpg'), alt: '详情图片13' },
        { url: require('@/assets/detail-14.jpg'), alt: '详情图片14' },
        { url: require('@/assets/detail-15.jpg'), alt: '详情图片15' },
        { url: require('@/assets/detail-16.jpg'), alt: '详情图片16' }
      ]
    }
  },
  computed: {
    // 展示用的图片
    displayImages() {
      return this.galleryImages
    }
  },
  methods: {
    // 解析路由参数
    parseRouteParams() {
      const hash = window.location.hash
      const match = hash.match(/#\/details\/(\d+)/)
      if (match) {
        this.projectId = parseInt(match[1])
        this.loadProjectData(this.projectId)
      }
      // 从 hash 中解析分类参数（独立于 projectId 解析）
      const categoryMatch = hash.match(/[?&]category=([^&]+)/)
      if (categoryMatch && categoryMatch[1]) {
        this.currentCategory = decodeURIComponent(categoryMatch[1])
      }
    },

    // 模拟后台请求获取项目数据
    async loadProjectData(id) {
      try {
        console.log('加载项目数据:', id)
        // 模拟API请求延迟
        await this.simulateApiRequest()

        // 模拟从后台获取的数据
        const mockApiData = {
          title: 'astro护眼小行星系列套尺',
          company: '中华文具',
          time: '2025.06',
          content: '工业设计',
          imageCredit: '吐得福、中华文具宣传图',
          imageCount: 10,
          intro: '本系列产品包含直尺、三角尺、量角器等常用文具，采用优质塑料材质，环保无毒。设计上融合了宇宙星空元素，将行星轨道、星座图案融入尺面刻度区域，让学习数学变得更加有趣。产品注重人体工学，握持舒适，适合学生日常使用。包装采用可回收材料，体现环保理念。'
        }

        // 设置文字信息
        this.projectTitle = mockApiData.title
        this.projectCompany = mockApiData.company
        this.projectTime = mockApiData.time
        this.projectContent = mockApiData.content
        this.projectImageCredit = mockApiData.imageCredit
        this.projectIntro = mockApiData.intro

        // 从本地资源中随机选择10张图片
        this.galleryImages = this.getRandomImages(mockApiData.imageCount)

      } catch (error) {
        console.error('加载项目数据失败:', error)
      }
    },

    // 模拟API请求
    simulateApiRequest() {
      return new Promise((resolve) => {
        setTimeout(resolve, 300)
      })
    },

    // 从本地图片中随机选择指定数量的图片
    getRandomImages(count) {
      const shuffled = [...this.localImages].sort(() => 0.5 - Math.random())
      return shuffled.slice(0, count).map((img, index) => ({
        ...img,
        caption: `设计细节展示 ${index + 1}`
      }))
    },

    // 返回项目列表
    goBack() {
      window.location.hash = '#/project'
    },

    // 处理分类切换
    onCategoryChange(categoryId) {
      // 跳转到项目页面并带上分类参数
      window.location.hash = `#/project?category=${categoryId}`
    }
  },
  mounted() {
    this.parseRouteParams()
  }
}
</script>

<style scoped>
/* 基础布局 */
.details-page {
  min-height: 100vh;
  background-color: #ffffff;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--page-padding, 2rem);
}

/* 项目信息区域 */
.info-section {
  padding: clamp(6rem, 10vw, 12rem) 0 clamp(3rem, 5vw, 6rem);
  background-color: #ffffff;
}

.info-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  max-width: 100%;
}

.project-meta {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 100%;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.95rem;
}

.meta-label {
  color: #333;
  font-weight: 400;
}

.meta-divider {
  color: #333;
  font-weight: 400;
}

.meta-value {
  color: #333;
  font-weight: 400;
  word-break: break-word;
}

/* 项目介绍 */
.project-intro {
  margin-top: 0.5rem;
}

.project-intro p {
  color: #333;
  font-size: 0.95rem;
  line-height: 1.8;
  font-weight: 400;
}

/* 图片展示区域 */
.gallery-section {
  padding: 0.1rem 0;
  background-color: #ffffff;
}

.gallery-title {
  text-align: center;
  margin-bottom: 4rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

.gallery-item {
  position: relative;
}

.gallery-item.item-full {
  grid-column: span 1;
}

.gallery-image-wrapper {
  position: relative;
  overflow: hidden;
  border-radius: 4px;
  background-color: #f0f0f0;
  aspect-ratio: 16 / 9;
}

.gallery-item.item-half .gallery-image-wrapper {
  aspect-ratio: 16 / 9;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.gallery-image-wrapper:hover .gallery-image {
  transform: scale(1.05);
}

.image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 1.5rem;
  transition: background 0.4s ease;
}

.gallery-image-wrapper:hover .image-overlay {
  background: rgba(0, 0, 0, 0.2);
}

.image-number {
  font-size: 0.75rem;
  color: white;
  opacity: 0;
  transition: opacity 0.4s ease;
  font-weight: 300;
  letter-spacing: 0.1em;
}

.gallery-image-wrapper:hover .image-number {
  opacity: 1;
}

.image-caption {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: #aaa;
  font-weight: 300;
}



/* 返回按钮区域 */
.back-section {
  padding: 4rem 0 6rem;
  background-color: #ffffff;
  text-align: center;
}

.back-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background-color: transparent;
  border: none;
  color: #333;
  padding: 1rem 2rem;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
  letter-spacing: 0.05em;
}

.back-button:hover {
  color: #666;
}

/* 响应式设计 */
/* 笔记本小屏适配 */
@media (max-width: 1280px) {
  .info-section {
    padding: 10rem 0 5rem;
  }
  
  .gallery-grid {
    gap: 2.5rem;
  }
}

@media (max-width: 1024px) {
  .info-section {
    padding: 8rem 0 4rem;
  }
  
  .info-grid {
    gap: 3rem;
  }
  
  .gallery-grid {
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .container {
    padding: 0 var(--page-padding-sm, 1.5rem);
  }

  .info-section {
    padding: 6rem 0 3rem;
  }

  .meta-item {
    font-size: 0.9rem;
  }

  .gallery-section {
    padding: 3rem 0;
  }

  .gallery-grid {
    gap: 1.5rem;
  }

  .gallery-image-wrapper {
    aspect-ratio: 16 / 9;
  }
}

@media (max-width: 480px) {
  .container {
    padding: 0 1rem;
  }



  .gallery-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .gallery-item.item-full {
    grid-column: span 1;
  }

  .gallery-image-wrapper {
    aspect-ratio: 4 / 3;
  }

  .gallery-item.item-half .gallery-image-wrapper {
    aspect-ratio: 4 / 3;
  }
}
</style>

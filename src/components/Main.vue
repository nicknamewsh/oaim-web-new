<template>
  <main class="main">
    <div class="main-content">
      <!-- 全屏媒体容器 -->
      <div class="media-container">
        <!-- 视频显示 -->
        <div v-if="mediaData && !mediaData.isPic" class="video-wrapper">
          <video 
            :src="mediaData.videoUrl" 
            class="hero-video"
            autoplay
            muted
            loop
            playsinline
            @loadeddata="onVideoLoaded"
            @error="onMediaError"
          ></video>
        </div>
        
        <!-- 轮播图显示 -->
        <div v-else-if="mediaData && mediaData.isPic" class="carousel-wrapper">
          <div 
            ref="carouselContainer"
            class="carousel-container"
            :class="getMoveDirectionClass(currentImage?.direction)"
          >
            <img 
              v-for="(image, index) in mediaData.images" 
              :key="index"
              :src="image.url"
              :alt="image.alt || '展示图片'"
              class="carousel-image"
              :class="{
                'active': index === currentIndex,
                'prev': index === prevIndex
              }"
              @load="onImageLoad"
              @error="onMediaError"
            />
          </div>
          <!-- 图片描述文字 -->
          <div 
            v-if="currentImage && currentImage.desc" 
            :key="currentIndex"
            class="carousel-desc"
          >
            {{ displayedText }}
          </div>
        </div>
        
        <!-- 加载状态 -->
        <div v-else-if="loading" class="media-loading">
          <div class="loading-spinner"></div>
          <p>正在加载媒体内容...</p>
        </div>
        
        <!-- 错误状态 -->
        <div v-else-if="error" class="media-error">
          <svg class="error-icon" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
          </svg>
          <p>{{ error }}</p>
          <button class="retry-button" @click="loadMediaData">重试</button>
        </div>
        
        <!-- 占位符 -->
        <div v-else class="media-placeholder">
          <div class="placeholder-content">
            <svg class="placeholder-icon" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" fill="currentColor"/>
            </svg>
            <p>等待后台数据...</p>
          </div>
        </div>
      </div>
    </div>
  </main>
  <Footer />
</template>

<script>
import Footer from './Footer.vue'
export default {
  name: 'Main',
  components: {
    Footer
  },
  data() {
    return {
      // 媒体数据
      mediaData: null,
      loading: false,
      error: null,
      // 轮播图相关
      currentIndex: 0,
      prevIndex: -1,
      autoPlayInterval: null,
      // 后台API地址
      apiUrl: '/api/main-media',
      // 打字机效果相关
      displayedText: '',
      typingInterval: null,
      isTypingComplete: false
    }
  },
  computed: {
    currentImage() {
      if (this.mediaData && this.mediaData.isPic && this.mediaData.images.length > 0) {
        return this.mediaData.images[this.currentIndex];
      }
      return null;
    }
  },
  watch: {
    currentImage: {
      immediate: true,
      handler(newVal) {
        if (newVal && newVal.desc) {
          this.startTyping(newVal.desc);
        }
      }
    }
  },
  methods: {
    // 获取媒体数据
    async loadMediaData() {
      this.loading = true;
      this.error = null;
      
      try {
        // 模拟API调用
        const response = await this.fetchMediaData();
        this.mediaData = response.data;
        
        // 如果是图片轮播，先触发第一张图片动画，再启动自动播放
        if (this.mediaData && this.mediaData.isPic && this.mediaData.images.length > 0) {
          // 强制重置索引来触发首图active类和动画
          this.currentIndex = -1;
          this.$nextTick(() => {
            this.currentIndex = 0;
            // 确保首图动画立即开始
            setTimeout(() => {
              const container = this.$refs.carouselContainer;
              if (container) {
                const firstImage = container.querySelector('.carousel-image.active');
                if (firstImage) {
                  // 强制触发动画
                  firstImage.style.animation = 'none';
                  firstImage.offsetHeight;
                  firstImage.style.animation = '';
                }
              }
            }, 50);
            // 多张图片才启动自动轮播
            if (this.mediaData.images.length > 1) {
              this.startAutoPlay();
            }
          });
        }
      } catch (err) {
        console.error('加载媒体数据失败:', err);
        this.error = '媒体内容加载失败，请稍后重试';
      } finally {
        this.loading = false;
      }
    },
    
    // 模拟API调用
    fetchMediaData() {
      return new Promise((resolve) => {
        setTimeout(() => {
          // 模拟后台返回的数据结构
          const mockData = {
            data: {
              isPic: true, // true表示显示图片，false表示显示视频
              videoUrl: '', // 视频URL
              images: [
                {
                  url: require('@/assets/detail-1.jpg'),
                  alt: '设计作品展示1',
                  direction: 'bottom',
                  desc: '网站正在维护中'
                },
                {
                  url: require('@/assets/detail-17.jpg'),
                  alt: '设计作品展示2',
                  direction: 'top',
                  desc: '网站正在维护中'
                },
                {
                  url: require('@/assets/detail-3.jpg'),
                  alt: '设计作品展示3',
                  direction: 'right',
                  desc: '网站正在维护中'
                }
              ]
            }
          };
          resolve(mockData);
        }, 1000);
      });
    },
    
    // 轮播图方法
    nextSlide() {
      if (this.mediaData && this.mediaData.images.length > 0) {
        const oldIndex = this.currentIndex;
        const nextIndex = (oldIndex + 1) % this.mediaData.images.length;
        
        // 获取即将淡出图片的当前transform状态
        const container = this.$refs.carouselContainer;
        if (container) {
          const images = container.querySelectorAll('.carousel-image');
          const oldImageEl = images[oldIndex];
          if (oldImageEl) {
            // 获取computed transform并保存为内联样式
            const computedStyle = window.getComputedStyle(oldImageEl);
            oldImageEl.style.transform = computedStyle.transform;
            oldImageEl.style.webkitTransform = computedStyle.webkitTransform || computedStyle.transform;
          }
        }
        
        // 设置前一张图片索引，用于淡出
        this.prevIndex = oldIndex;
        
        // 切换到新图片
        this.currentIndex = nextIndex;
        
        // 重置新图片的动画
        this.$nextTick(() => {
          if (container) {
            const images = container.querySelectorAll('.carousel-image');
            const nextImageEl = images[nextIndex];
            if (nextImageEl) {
              // 清除可能存在的内联transform，让CSS动画接管
              nextImageEl.style.transform = '';
              nextImageEl.style.webkitTransform = '';
              // 重置动画
              nextImageEl.style.animation = 'none';
              nextImageEl.offsetHeight; // 触发重排
              nextImageEl.style.animation = '';
            }
          }
        });
        
        // 动画完成后清除前一张图片标记
        setTimeout(() => {
          this.prevIndex = -1;
        }, 800);
      }
    },
    
    // 根据方向获取移动CSS类
    getMoveDirectionClass(direction) {
      const directionMap = {
        'left': 'move-left',
        'right': 'move-right',
        'top': 'move-top',
        'bottom': 'move-bottom'
      };
      return directionMap[direction] || 'move-left';
    },

    // 根据方向获取描述文字动画CSS类
    getDescAnimationClass(direction) {
      const directionMap = {
        'left': 'desc-fade-left',
        'right': 'desc-fade-right',
        'top': 'desc-fade-top',
        'bottom': 'desc-fade-bottom'
      };
      return directionMap[direction] || 'desc-fade-left';
    },
    
    getNextIndex() {
      return -1;
    },
    
    // 自动播放控制
    startAutoPlay() {
      this.stopAutoPlay();
      this.autoPlayInterval = setInterval(() => {
        this.nextSlide();
      }, 5000); // 5秒切换一次
    },
    
    stopAutoPlay() {
      if (this.autoPlayInterval) {
        clearInterval(this.autoPlayInterval);
        this.autoPlayInterval = null;
      }
    },

    // 重置当前图片的动画
    resetCurrentImageAnimation() {
      this.$nextTick(() => {
        const container = this.$refs.carouselContainer;
        if (container && this.currentIndex >= 0) {
          const images = container.querySelectorAll('.carousel-image');
          const currentImageEl = images[this.currentIndex];
          if (currentImageEl) {
            // 重置动画
            currentImageEl.style.animation = 'none';
            currentImageEl.offsetHeight; // 触发重排
            currentImageEl.style.animation = '';
          }
        }
      });
    },

    // 打字机效果
    startTyping(text) {
      // 清除之前的打字动画
      this.stopTyping();
      this.displayedText = '';
      this.isTypingComplete = false;

      let index = 0;
      this.typingInterval = setInterval(() => {
        if (index < text.length) {
          this.displayedText += text[index];
          index++;
        } else {
          this.stopTyping();
          this.isTypingComplete = true;
        }
      }, 100); // 每个字符间隔100ms
    },

    stopTyping() {
      if (this.typingInterval) {
        clearInterval(this.typingInterval);
        this.typingInterval = null;
      }
    },
    
    // 事件处理
    onVideoLoaded() {
      console.log('视频加载完成');
    },
    
    onImageLoad(event) {
      console.log('图片加载完成:', event.target.src);
    },
    
    onMediaError(error) {
      console.error('媒体加载错误:', error);
      this.error = '媒体内容加载失败';
    }
  },
  
  mounted() {
    // 组件挂载时加载媒体数据
    this.loadMediaData();
  },

  beforeUnmount() {
    // 组件销毁前清理定时器
    this.stopAutoPlay();
    this.stopTyping();
  }
}
</script>

<style scoped>
.main {
  flex: 1;
  padding: 0;
  min-height: 100vh;
  background-color: #000;
}

.main-content {
  width: 100%;
  height: 100vh;
}

/* 全屏媒体容器 */
.media-container {
  position: relative;
  width: 100vw;
  height: 100vh;
  overflow: hidden;
  background-color: #000;
}

/* 视频样式 */
.video-wrapper {
  width: 100%;
  height: 100%;
}

.hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 轮播图样式 */
.carousel-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel-container {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

/* 淡入淡出过渡效果 */
.carousel-image {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  z-index: 0;
  /* 只对opacity做过渡，transform由动画控制 */
  transition: opacity 0.8s ease-in-out;
  -webkit-transition: opacity 0.8s ease-in-out;
  /* 默认动画暂停 */
  animation-play-state: paused;
  -webkit-animation-play-state: paused;
  /* 动画起始位置，与keyframes 0%一致 */
  transform: translate(-51%, -50%) scale(1.7);
  -webkit-transform: translate(-51%, -50%) scale(1.7);
}

/* 当前显示的图片 - 动画运行 */
.carousel-image.active {
  opacity: 1;
  z-index: 2;
  animation-play-state: running;
  -webkit-animation-play-state: running;
}

/* 前一张图片 - 正在淡出，保持在动画最终位置 */
.carousel-image.prev {
  opacity: 0;
  z-index: 1;
  /* 不需要动画，JS已经保存了transform内联样式 */
  animation: none !important;
  -webkit-animation: none !important;
}

/* 图片描述文字样式 */
.carousel-desc {
  position: absolute;
  top: 50%;
  left: clamp(50px, 4vw, 60px);
  transform: translateY(-50%);
  color: #0f0f0f;
  font-size: clamp(18px, 2vw, 26px);
  font-weight: 400;
  z-index: 10;
  max-width: min(600px, 50vw);
  text-align: left;
  line-height: 1.5;
  opacity: 1;
}

/* 光标样式 */
.cursor {
  display: inline-block;
  width: 3px;
  height: 1em;
  background-color: #000;
  margin-left: 2px;
  vertical-align: middle;
}

.cursor.blink {
  animation: blink 1s infinite;
  -webkit-animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

@-webkit-keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

/* 描述文字渐入动画 - 从左向右 */
.desc-fade-left {
  animation: fadeInDescLeft 0.8s ease-out forwards;
  -webkit-animation: fadeInDescLeft 0.8s ease-out forwards;
}

@keyframes fadeInDescLeft {
  0% {
    opacity: 0;
    transform: translateY(-50%) translateX(-30px);
    -webkit-transform: translateY(-50%) translateX(-30px);
  }
  100% {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
    -webkit-transform: translateY(-50%) translateX(0);
  }
}

@-webkit-keyframes fadeInDescLeft {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-50%) translateX(-30px);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(-50%) translateX(0);
  }
}

/* 描述文字渐入动画 - 从右向左 */
.desc-fade-right {
  animation: fadeInDescRight 0.8s ease-out forwards;
  -webkit-animation: fadeInDescRight 0.8s ease-out forwards;
}

@keyframes fadeInDescRight {
  0% {
    opacity: 0;
    transform: translateY(-50%) translateX(30px);
    -webkit-transform: translateY(-50%) translateX(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(-50%) translateX(0);
    -webkit-transform: translateY(-50%) translateX(0);
  }
}

@-webkit-keyframes fadeInDescRight {
  0% {
    opacity: 0;
    -webkit-transform: translateY(-50%) translateX(30px);
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(-50%) translateX(0);
  }
}

/* 描述文字渐入动画 - 从上向下 */
.desc-fade-top {
  animation: fadeInDescTop 0.8s ease-out forwards;
  -webkit-animation: fadeInDescTop 0.8s ease-out forwards;
}

@keyframes fadeInDescTop {
  0% {
    opacity: 0;
    transform: translateY(calc(-50% - 30px));
    -webkit-transform: translateY(calc(-50% - 30px));
  }
  100% {
    opacity: 1;
    transform: translateY(-50%);
    -webkit-transform: translateY(-50%);
  }
}

@-webkit-keyframes fadeInDescTop {
  0% {
    opacity: 0;
    -webkit-transform: translateY(calc(-50% - 30px));
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(-50%);
  }
}

/* 描述文字渐入动画 - 从下向上 */
.desc-fade-bottom {
  animation: fadeInDescBottom 0.8s ease-out forwards;
  -webkit-animation: fadeInDescBottom 0.8s ease-out forwards;
}

@keyframes fadeInDescBottom {
  0% {
    opacity: 0;
    transform: translateY(calc(-50% + 30px));
    -webkit-transform: translateY(calc(-50% + 30px));
  }
  100% {
    opacity: 1;
    transform: translateY(-50%);
    -webkit-transform: translateY(-50%);
  }
}

@-webkit-keyframes fadeInDescBottom {
  0% {
    opacity: 0;
    -webkit-transform: translateY(calc(-50% + 30px));
  }
  100% {
    opacity: 1;
    -webkit-transform: translateY(-50%);
  }
}

/* 向左移动效果 - 所有图片都应用动画，通过animation-play-state控制 */
.move-left .carousel-image {
  animation: kenBurnsLeft 5s linear forwards;
  -webkit-animation: kenBurnsLeft 5s linear forwards;
}

@keyframes kenBurnsLeft {
  0% {
    transform: translate(-51%, -50%) scale(1.7);
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    transform: translate(-59%, -50%) scale(1.7);
    -webkit-transform: translate(-59%, -50%) scale(1.7);
  }
}

@-webkit-keyframes kenBurnsLeft {
  0% {
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    -webkit-transform: translate(-59%, -50%) scale(1.7);
  }
}

/* 向右移动效果 */
.move-right .carousel-image {
  animation: kenBurnsRight 5s linear forwards;
  -webkit-animation: kenBurnsRight 5s linear forwards;
}

@keyframes kenBurnsRight {
  0% {
    transform: translate(-51%, -50%) scale(1.7);
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    transform: translate(-43%, -50%) scale(1.7);
    -webkit-transform: translate(-43%, -50%) scale(1.7);
  }
}

@-webkit-keyframes kenBurnsRight {
  0% {
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    -webkit-transform: translate(-43%, -50%) scale(1.7);
  }
}

/* 向上移动效果 */
.move-top .carousel-image {
  animation: kenBurnsTop 5s linear forwards;
  -webkit-animation: kenBurnsTop 5s linear forwards;
}

@keyframes kenBurnsTop {
  0% {
    transform: translate(-51%, -50%) scale(1.7);
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    transform: translate(-51%, -58%) scale(1.7);
    -webkit-transform: translate(-51%, -58%) scale(1.7);
  }
}

@-webkit-keyframes kenBurnsTop {
  0% {
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    -webkit-transform: translate(-51%, -58%) scale(1.7);
  }
}

/* 向下移动效果 */
.move-bottom .carousel-image {
  animation: kenBurnsBottom 5s linear forwards;
  -webkit-animation: kenBurnsBottom 5s linear forwards;
}

@keyframes kenBurnsBottom {
  0% {
    transform: translate(-51%, -50%) scale(1.7);
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    transform: translate(-51%, -42%) scale(1.7);
    -webkit-transform: translate(-51%, -42%) scale(1.7);
  }
}

@-webkit-keyframes kenBurnsBottom {
  0% {
    -webkit-transform: translate(-51%, -50%) scale(1.7);
  }
  100% {
    -webkit-transform: translate(-51%, -42%) scale(1.7);
  }
}

/* 加载状态 */
.media-loading {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  background-color: #000;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #333;
  border-top: 3px solid #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  -webkit-animation: spin 1s linear infinite;
  margin-bottom: 1rem;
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
.media-error {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #fff;
  background-color: #000;
  text-align: center;
  padding: 2rem;
}

.error-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
  color: #ff6b6b;
}

.retry-button {
  margin-top: 1rem;
  background-color: #fff;
  color: #000;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.retry-button:hover {
  background-color: #e0e0e0;
}

/* 占位符样式 */
.media-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  background-color: #000;
}

.placeholder-content {
  text-align: center;
}

.placeholder-icon {
  width: 48px;
  height: 48px;
  margin-bottom: 1rem;
  color: #333;
}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .main {
    background-color: #000;
  }
  
  .media-container {
    background-color: #000;
  }
  
  .media-placeholder {
    background-color: #000;
    color: #666;
  }
  
  .placeholder-icon {
    color: #333;
  }
  
  .media-error {
    color: #fff;
    background-color: #000;
  }
  
  .error-icon {
    color: #ff6b6b;
  }
}

/* 减少运动偏好 */
@media (prefers-reduced-motion: reduce) {
  .carousel-image.active {
    animation: none !important;
  }
  
  .loading-spinner {
    animation: none;
  }
}

/* 笔记本小屏适配 */
@media (max-width: 1280px) {
  .carousel-desc {
    font-size: clamp(16px, 1.8vw, 22px);
    max-width: min(500px, 45vw);
  }
}

/* 平板适配 */
@media (max-width: 1024px) {
  .carousel-desc {
    font-size: clamp(14px, 1.6vw, 18px);
    max-width: min(400px, 40vw);
  }
}

/* 移动端适配 */
@media (max-width: 768px) {
  .carousel-desc {
    font-size: 16px;
    max-width: 70vw;
    line-height: 1.6;
  }
}

/* 小屏手机适配 */
@media (max-width: 480px) {
  .carousel-desc {
    font-size: 14px;
    max-width: 80vw;
  }
}
</style>
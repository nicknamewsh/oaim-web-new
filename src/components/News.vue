<template>
  <div class="news-page">
    <div class="news-container">
      <!-- 左侧新闻内容区 -->
      <div class="news-content-left">
        <div 
          v-for="(news, index) in newsList" 
          :key="news.id" 
          :id="`news-${news.id}`"
          class="news-item"
          :class="{ 'active': currentIndex === index }"
        >
          <div class="news-text-section">
            <h2 class="news-title">{{ news.title }}</h2>
            <p class="news-description">
              <span class="description-text">{{ getDisplayDescription(news, index) }}</span>
              <span
                v-if="isDescriptionOverflow(news.description) && !isExpanded(index)"
                class="ellipsis"
              >...</span>
              <button
                v-if="isDescriptionOverflow(news.description)"
                class="expand-btn"
                @click="toggleExpand(index)"
                :title="isExpanded(index) ? '收起' : '展开更多'"
              >
                <span class="plus-icon" :class="{ 'expanded': isExpanded(index) }">+</span>
              </button>
            </p>
            <br />
            <a 
              v-if="news.wechatUrl" 
              :href="news.wechatUrl" 
              target="_blank"
              class="wechat-detail-link"
            >
              公众号案例
            </a>
          </div>
          <!-- 桌面端图片 -->
          <div class="desktop-news-image-wrapper">
            <img 
              v-if="news.image" 
              :src="news.image" 
              :alt="news.title"
              class="desktop-news-image"
              @error="handleImageError"
              :class="{ 'clickable': news.wechatUrl }"
            />
            <div v-else class="desktop-news-image-placeholder">
              <span>暂无图片</span>
            </div>
          </div>
          <!-- 移动端图片 -->
          <div class="mobile-news-image-wrapper">
            <img 
              v-if="news.image" 
              :src="news.image" 
              :alt="news.title"
              class="mobile-news-image"
              @error="handleImageError"
              @click="openWechatUrl(news.wechatUrl)"
              :class="{ 'clickable': news.wechatUrl }"
            />
            <div v-else class="mobile-news-image-placeholder">
              <span>暂无图片</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧时间线 -->
      <div class="news-timeline-right" ref="timelineNav">
        <div class="timeline-container">
          <div class="timeline-line"></div>
          <div
            v-for="(news, index) in newsList"
            :key="`timeline-${news.id}`"
            class="timeline-item"
            :class="{ 'active': currentIndex === index }"
            @click="scrollToNews(index)"
          >
            <span class="timeline-day">{{ formatDay(news.date) }}</span>
            <div class="timeline-year-box">{{ formatYear(news.date) }}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'News',
  data() {
    return {
      newsList: [],
      currentIndex: 0,
      isScrolling: false,
      scrollTimeout: null,
      centerScrollTimeout: null,
      touchStartY: 0,
      expandedItems: new Set(),
      maxDescriptionLength: 300
    }
  },
  mounted() {
    this.fetchNewsData()
    this.setupScrollListener()
    this.setupTouchListener()
  },
  beforeUnmount() {
    this.removeScrollListener()
    this.removeTouchListener()
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout)
    }
    if (this.centerScrollTimeout) {
      clearTimeout(this.centerScrollTimeout)
    }
  },
  methods: {
    // 获取新闻数据
    async fetchNewsData() {
      try {
        // 这里替换为实际的后台API地址
        // const response = await fetch('/api/news')
        // const data = await response.json()
        // this.newsList = data

        // 模拟数据，实际使用时删除
        this.newsList = [
          {
            id: 1,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心,我们相信好的设计可以改变我们生活，改变世界。我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心,我们相信好的设计可以改变我们生活，改变世界。我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心,我们相信好的设计可以改变我们生活，改变世界。我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心,我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-1.jpg'),
            date: '2025-10-30',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 2,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-2.jpg'),
            date: '2024-10-20',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 3,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-3.jpg'),
            date: '2024-09-15',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 4,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 4,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 5,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 6,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 7,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 8,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          },
          {
            id: 9,
            title: '事件主题',
            description: '我们更多在坚持一种设计原则去完成大量以用户为中心展开的设计行为使得我们设计的产品能够触动人心，我们相信好的设计可以改变我们生活，改变世界。',
            image: require('@/assets/detail-4.jpg'),
            date: '2024-08-10',
            wechatUrl: 'https://mp.weixin.qq.com'
          }
        ]
      } catch (error) {
        console.error('获取新闻数据失败:', error)
      }
    },

    // 格式化日期 - 返回日/月
    formatDay(dateString) {
      const date = new Date(dateString)
      const month = date.getMonth() + 1
      const day = date.getDate()
      return `${month}/${day}`
    },

    // 格式化日期 - 返回年
    formatYear(dateString) {
      const date = new Date(dateString)
      return date.getFullYear()
    },

    // 滚动到指定新闻
    scrollToNews(index) {
      if (index < 0 || index >= this.newsList.length) return
      
      this.isScrolling = true
      this.currentIndex = index
      
      const newsElement = document.getElementById(`news-${this.newsList[index].id}`)
      if (newsElement) {
        newsElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }

      // 滚动右侧导航到当前激活项并居中
      this.$nextTick(() => {
        this.scrollTimelineToActive(index)
      })

      // 防止滚动冲突
      clearTimeout(this.scrollTimeout)
      this.scrollTimeout = setTimeout(() => {
        this.isScrolling = false
      }, 800)
    },

    // 设置滚动监听
    setupScrollListener() {
      window.addEventListener('scroll', this.handleScroll, { passive: true })
    },

    // 移除滚动监听
    removeScrollListener() {
      window.removeEventListener('scroll', this.handleScroll)
    },

    // 处理滚动事件
    handleScroll() {
      if (this.isScrolling || this.newsList.length === 0) return

      const viewportCenter = window.innerHeight / 2
      let closestIndex = 0
      let closestDistance = Infinity

      this.newsList.forEach((news, index) => {
        const element = document.getElementById(`news-${news.id}`)
        if (element) {
          const rect = element.getBoundingClientRect()
          const elementCenter = rect.top + rect.height / 2
          const distance = Math.abs(elementCenter - viewportCenter)
          
          if (distance < closestDistance) {
            closestDistance = distance
            closestIndex = index
          }
        }
      })

      if (closestIndex !== this.currentIndex) {
        this.currentIndex = closestIndex
        // 自动滚动右侧导航到当前项
        this.scrollTimelineToActive(closestIndex)
      }

      // 清除之前的居中滚动定时器
      if (this.centerScrollTimeout) {
        clearTimeout(this.centerScrollTimeout)
      }

      // 滚动停止后自动居中当前新闻
      this.centerScrollTimeout = setTimeout(() => {
        this.centerCurrentNews()
      }, 150)
    },

    // 将当前新闻居中显示
    centerCurrentNews() {
      if (this.isScrolling || this.newsList.length === 0) return

      const currentNews = this.newsList[this.currentIndex]
      if (!currentNews) return

      const element = document.getElementById(`news-${currentNews.id}`)
      if (element) {
        const rect = element.getBoundingClientRect()
        const viewportCenter = window.innerHeight / 2
        const elementCenter = rect.top + rect.height / 2
        const offset = elementCenter - viewportCenter

        // 只有当偏移量超过阈值时才居中
        if (Math.abs(offset) > 30) {
          this.isScrolling = true
          window.scrollBy({
            top: offset,
            behavior: 'smooth'
          })

          // 重置滚动状态
          clearTimeout(this.scrollTimeout)
          this.scrollTimeout = setTimeout(() => {
            this.isScrolling = false
          }, 500)
        }
      }
    },

    // 滚动右侧导航到当前激活项
    scrollTimelineToActive(index) {
      if (!this.$refs.timelineNav) return
      
      const container = this.$refs.timelineNav
      const items = container.querySelectorAll('.timeline-item')
      if (items[index]) {
        const item = items[index]
        const containerHeight = container.clientHeight
        const itemTop = item.offsetTop
        const itemHeight = item.clientHeight
        
        // 计算目标滚动位置，使当前项居中
        const targetScroll = itemTop - (containerHeight / 2) + (itemHeight / 2)
        
        container.scrollTo({
          top: Math.max(0, targetScroll),
          behavior: 'smooth'
        })
      }
    },

    // 设置触摸监听（移动端）
    setupTouchListener() {
      document.addEventListener('touchstart', this.handleTouchStart, { passive: true })
      document.addEventListener('touchend', this.handleTouchEnd, { passive: true })
    },

    // 移除触摸监听
    removeTouchListener() {
      document.removeEventListener('touchstart', this.handleTouchStart)
      document.removeEventListener('touchend', this.handleTouchEnd)
    },

    // 处理触摸开始
    handleTouchStart(e) {
      this.touchStartY = e.touches[0].clientY
    },

    // 处理触摸结束
    handleTouchEnd(e) {
      const touchEndY = e.changedTouches[0].clientY
      const diff = this.touchStartY - touchEndY
      const threshold = 50

      if (Math.abs(diff) > threshold) {
        if (diff > 0) {
          // 向上滑动 - 下一条
          this.scrollToNews(Math.min(this.currentIndex + 1, this.newsList.length - 1))
        } else {
          // 向下滑动 - 上一条
          this.scrollToNews(Math.max(this.currentIndex - 1, 0))
        }
      }
    },

    // 处理图片加载错误
    handleImageError(e) {
      e.target.style.display = 'none'
      e.target.nextElementSibling.style.display = 'flex'
    },

    // 判断描述是否超出限制
    isDescriptionOverflow(description) {
      return description && description.length > this.maxDescriptionLength
    },

    // 获取显示的描述文本
    getDisplayDescription(news, index) {
      if (!this.isDescriptionOverflow(news.description) || this.isExpanded(index)) {
        return news.description
      }
      return news.description.slice(0, this.maxDescriptionLength)
    },

    // 判断是否已展开
    isExpanded(index) {
      return this.expandedItems.has(index)
    },

    // 切换展开/收起状态
    toggleExpand(index) {
      if (this.expandedItems.has(index)) {
        this.expandedItems.delete(index)
      } else {
        this.expandedItems.add(index)
      }
      // 强制更新视图
      this.$forceUpdate()
    },

    // 打开公众号链接
    openWechatUrl(url) {
      if (url) {
        window.open(url, '_blank')
      }
    }
  }
}
</script>

<style scoped>
.news-page {
  min-height: 100vh;
  padding-top: 140px;
  background-color: #ffffff;
}

.news-container {
  display: flex;
  max-width: 1400px;
  margin: 0 auto;
  padding: 40px var(--page-padding, 180px) 40px 48px;
  gap: 40px;
  position: relative;
}

/* 左侧新闻内容区 */
.news-content-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

.news-item {
  display: flex;
  align-items: flex-start;
  gap: 40px;
  opacity: 0.4;
  transition: opacity 0.5s ease;
  padding-top: 20px;
}

.news-item.active {
  opacity: 1;
}

.news-text-section {
  flex: 1;
  min-width: 0;
}

.news-title {
  font-size: 28px;
  font-weight: 700;
  color: #000000;
  margin-bottom: 8px;
  line-height: 1.3;
}

.wechat-detail-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666666;
  text-decoration: none;
  margin-top: 12px;
  padding: 0;
  border: none;
  border-radius: 0;
  transition: all 0.3s ease;
  background-color: transparent;
}

.wechat-detail-link:hover {
  color: #000000;
}

.news-description {
  font-size: 15px;
  line-height: 1.8;
  color: #666666;
  margin: 0;
}

.description-text {
  display: inline;
}

.ellipsis {
  color: #999999;
  margin-right: 4px;
}

.expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
  vertical-align: middle;
}

.expand-btn .plus-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background-color: #000000;
  color: #ffffff;
  font-size: 14px;
  font-weight: 300;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.expand-btn .plus-icon.expanded {
  transform: rotate(45deg);
}

.expand-btn:hover .plus-icon {
  background-color: #333333;
  transform: scale(1.1);
}

.expand-btn:hover .plus-icon.expanded {
  transform: rotate(45deg) scale(1.1);
}

/* 桌面端图片样式 - 放在文字右侧 */
.desktop-news-image-wrapper {
  flex-shrink: 0;
  width: 400px;
}

.desktop-news-image {
  width: 100%;
  height: 340px;
  object-fit: cover;
  background-color: #f0f0f0;
  border-radius: 4px;
}

.desktop-news-image.clickable {
  cursor: pointer;
  transition: opacity 0.3s ease;
}

.desktop-news-image.clickable:hover {
  opacity: 0.85;
}

.desktop-news-image-placeholder {
  width: 100%;
  height: 340px;
  background-color: #f0f0f0;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999999;
  font-size: 14px;
}

.wechat-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  text-decoration: none;
  vertical-align: middle;
}

.plus-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background-color: #000000;
  color: #ffffff;
  font-size: 14px;
  font-weight: 300;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.wechat-link:hover .plus-icon {
  background-color: #333333;
  transform: scale(1.1);
}

/* 移动端图片默认隐藏 */
.mobile-news-image-wrapper {
  display: none;
}

/* 中间图片区 */
.news-image-center {
  display: none;
}

/* 右侧时间线 */
.news-timeline-right {
  width: 160px;
  flex-shrink: 0;
  position: fixed;
  right: clamp(60px, 10vw, 160px);
  top: 140px;
  bottom: 20px;
  z-index: 100;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.news-timeline-right::-webkit-scrollbar {
  display: none;
}

.timeline-container {
  display: flex;
  flex-direction: column;
  gap: 50px;
  position: relative;
  padding: 100px 0;
}

.timeline-line {
  position: absolute;
  left: 70%;
  top: 0;
  height: 100%;
  width: 1px;
  background-color: #202020;
  transform: translateX(-50%);
  z-index: 0;
}

.timeline-item {
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  z-index: 1;
  padding: 12px 0;
  gap: 16px;
}

.timeline-day {
  font-size: 16px;
  color: #999999;
  transition: color 0.3s ease;
  min-width: 50px;
  text-align: right;
}

.timeline-year-box {
  font-size: 16px;
  font-weight: 500;
  color: #000000;
  padding: 6px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  transition: all 0.3s ease;
  background-color: #ffffff;
  min-width: 60px;
  text-align: center;
  position: relative;
}

.timeline-item:hover .timeline-day {
  color: #000000;
}

.timeline-item:hover .timeline-year-box {
  border-color: #000000;
}

.timeline-item.active .timeline-day {
  color: #000000;
}

.timeline-item.active .timeline-year-box {
  background-color: #ffffff;
  color: #000000;
  border-color: #000000;
  border-radius: 6px;
}

/* 平板端适配 */
@media (max-width: 1440px) {
  .news-container {
    padding: 35px clamp(100px, 15vw, 200px) 35px 40px;
    gap: 35px;
  }
  
  .news-timeline-right {
    width: 150px;
  }
  
  .desktop-news-image-wrapper {
    width: 350px;
  }
  
  .desktop-news-image,
  .desktop-news-image-placeholder {
    height: 300px;
  }
}

@media (max-width: 1280px) {
  .news-container {
    padding: 30px clamp(80px, 12vw, 180px) 30px 32px;
    gap: 30px;
  }
  
  .news-timeline-right {
    width: 140px;
    top: 135px;
  }
  
  .desktop-news-image-wrapper {
    width: 320px;
  }
  
  .desktop-news-image,
  .desktop-news-image-placeholder {
    height: 280px;
  }
  
  .news-title {
    font-size: 26px;
  }
  
  .timeline-container {
    gap: 40px;
    padding: 90px 0;
  }
}

@media (max-width: 1024px) {
  .news-page {
    padding-top: 130px;
  }
  
  .news-container {
    padding: 30px clamp(150px, 20vw, 230px) 30px 32px;
    gap: 30px;
  }

  .news-timeline-right {
    right: clamp(50px, 8vw, 100px);
    width: 130px;
    top: 125px;
  }

  .news-content-left {
    flex: 1;
  }

  .news-title {
    font-size: 22px;
  }
  
  .desktop-news-image-wrapper {
    width: 280px;
  }

  .news-image-center {
    flex: 0.8;
  }

  .news-image,
  .news-image-placeholder {
    height: 240px;
    max-width: 340px;
  }
  
  .desktop-news-image,
  .desktop-news-image-placeholder {
    height: 240px;
  }

  .timeline-container {
    gap: 30px;
    padding: 70px 0;
  }

  .timeline-day {
    font-size: 14px;
    min-width: 42px;
  }

  .timeline-year-box {
    font-size: 14px;
    padding: 4px 10px;
    min-width: 50px;
  }
}

/* 手机端适配 */
@media (max-width: 768px) {
  .news-page {
    padding-top: 120px;
  }

  .news-container {
    flex-direction: column;
    padding: 20px 24px;
    gap: 0;
  }

  /* 左侧内容区 - 手机端调整 */
  .news-content-left {
    gap: 12px;
    order: 1;
  }

  .news-item {
    min-height: auto;
    padding: 16px 0;
    opacity: 1;
    border-bottom: 1px solid #f0f0f0;
  }

  .news-item:last-child {
    border-bottom: none;
  }

  .news-title {
    font-size: 20px;
    margin-bottom: 6px;
  }

  .wechat-detail-link {
    font-size: 12px;
    margin-top: 10px;
  }

  .news-description {
    font-size: 14px;
    line-height: 1.7;
  }

  /* 中间图片区 - 手机端放在文字下方 */
  .news-image-center {
    display: none;
  }

  /* 桌面端图片在手机端隐藏 */
  .desktop-news-image-wrapper {
    display: none;
  }

  .news-text-section {
    max-width: 100%;
  }

  /* 移动端图片样式 */
  .mobile-news-image-wrapper {
    display: block;
    width: 100%;
    margin-top: 16px;
  }

  .mobile-news-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
    border-radius: 4px;
    background-color: #f0f0f0;
  }

  .mobile-news-image-placeholder {
    width: 100%;
    height: 220px;
    background-color: #f0f0f0;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #999999;
    font-size: 14px;
  }

  /* 右侧时间线 - 手机端改为顶部横向 */
  .news-timeline-right {
    width: 100%;
    order: 0;
    margin-bottom: 20px;
    position: relative;
    top: auto;
    bottom: auto;
    right: auto;
    overflow-y: visible;
  }

  .timeline-container {
    position: relative;
    top: auto;
    transform: none;
    flex-direction: row;
    gap: 12px;
    overflow-x: auto;
    padding: 10px 0;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  .timeline-container::-webkit-scrollbar {
    display: none;
  }

  .timeline-line {
    display: none;
  }

  .timeline-item {
    flex-direction: row;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    padding: 10px 14px;
    background-color: #f8f8f8;
    border-radius: 8px;
    border: 1px solid transparent;
  }

  .timeline-item.active {
    border-color: #000000;
    background-color: #f8f8f8;
  }

  .timeline-day {
    font-size: 14px;
    min-width: auto;
  }

  .timeline-year-box {
    font-size: 14px;
    padding: 3px 8px;
    border: 1px solid #000000;
    min-width: auto;
  }

  .timeline-item.active .timeline-year-box {
    border-color: #000000;
    color: #000000;
    background-color: #ffffff;
  }

  .timeline-item.active .timeline-day {
    color: #000000;
  }
}

/* 小屏手机适配 */
@media (max-width: 480px) {
  .news-container {
    padding: 16px 20px;
  }

  .news-title {
    font-size: 18px;
  }

  .news-description {
    font-size: 13px;
  }

  .timeline-item {
    padding: 8px 12px;
    gap: 6px;
  }

  .timeline-day {
    font-size: 13px;
  }

  .timeline-year-box {
    font-size: 13px;
    padding: 2px 6px;
  }
}
</style>

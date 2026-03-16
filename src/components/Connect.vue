<template>
  <div class="connect-page">
    <!-- 第一屏：打字机效果 -->
    <transition name="cross-fade">
      <section v-show="showTypewriterScreen" class="screen typewriter-screen cross-fade-screen">
        <div class="typewriter-wrapper">
          <p class="typewriter-text">{{ displayedText }}</p>
        </div>
        
        <!-- 加载状态 -->
        <div v-if="loading" class="loading-state">
          <div class="loading-spinner"></div>
          <span>加载中...</span>
        </div>
        
        <!-- 错误状态 -->
        <div v-if="error" class="error-state">
          <span>{{ error }}</span>
          <button @click="fetchQuote" class="retry-btn">重试</button>
        </div>
        
      </section>
    </transition>

    <!-- 第二屏：用户输入信息 + 公司联系信息（合并为一屏） -->
    <transition name="cross-fade">
      <section v-show="!showTypewriterScreen" class="screen main-screen cross-fade-screen" ref="inputScreen">
        <div class="screen-content">
          <!-- 堆叠卡片容器 -->
          <div 
            class="stack-container" 
            ref="stackContainer"
            @wheel="handleStackWheel"
            @touchstart="handleStackTouchStart"
            @touchmove="handleStackTouchMove"
            @touchend="handleStackTouchEnd"
          >
            <!-- 渐变遮罩层 -->
            <div class="stack-fade-top"></div>
            <div class="stack-fade-bottom"></div>
            
            <!-- 上方卡片：用户表单 -->
            <div 
              class="stack-card stack-card-upper"
              :class="{ 'highlighted': scrollProgress < 0.5, 'dimmed': scrollProgress >= 0.5 }"
              :style="{ transform: `translateY(${upperCardOffset}px) rotateX(${upperCardRotateX}deg)` }"
            >
              <div class="form-section" :class="{ 'success-bg': isSubmitSuccess }">
                <div v-if="!isSubmitted" class="form-wrapper">
                  <div class="input-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInputRowAngle[0]}deg)` }">
                    <input v-model="userName" type="text" class="form-input" placeholder="称谓" />
                  </div>
                  <div class="input-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInputRowAngle[1]}deg)` }">
                    <input v-model="userPhone" type="text" class="form-input" placeholder="电话" />
                  </div>
                  <div class="input-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInputRowAngle[2]}deg)` }">
                    <input v-model="userCompany" type="text" class="form-input" placeholder="公司" />
                  </div>
                  <div class="input-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInputRowAngle[3]}deg)` }">
                    <input v-model="userMessage" type="text" class="form-input" placeholder="信息" @keyup.enter="submitMessage" />
                  </div>
                  <button
                    @click="submitMessage"
                    class="submit-btn"
                    :disabled="submitting"
                  >
                    {{ submitting ? '发送中...' : '发送信息' }}
                  </button>
                </div>
                <div v-else class="success-message" :class="{ 'success-state': isSubmitSuccess }">
                  <p>{{ isSubmitSuccess ? '成功发送' : '已收到信息，我们将尽快与您对接' }}</p>
                </div>
              </div>
            </div>

            <!-- 下方卡片：公司信息 -->
            <div 
              class="stack-card stack-card-lower"
              :class="{ 'highlighted': scrollProgress >= 0.5, 'dimmed': scrollProgress < 0.5 }"
              :style="{ transform: `translateY(${lowerCardOffset}px) rotateX(${lowerCardRotateX}deg)` }"
            >
              <div class="company-info-section">
                <div class="company-info">
                  <div class="info-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInfoRowAngle[0]}deg)` }">
                    <h3 class="info-title">你好，互相认识一下</h3>
                  </div>
                  <div class="info-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInfoRowAngle[1]}deg)` }">
                    <div class="info-item">
                      <span class="info-label">电话：</span>
                      <span class="info-value">13813043023</span>
                    </div>
                  </div>
                  <div class="info-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInfoRowAngle[2]}deg)` }">
                    <div class="info-item">
                      <span class="info-label">邮箱：</span>
                      <span class="info-value">miao@oaimdesign.com</span>
                    </div>
                  </div>
                  <div class="info-cylinder" :style="{ transform: `perspective(1500px) rotateX(${getInfoRowAngle[3]}deg)` }">
                    <div class="info-item">
                      <span class="info-label">地址：</span>
                      <span class="info-value">南京市雨花台区龙飞路12号锦都大厦2楼207A室</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </transition>

    <!-- 右侧固定竖轴导航 -->
    <div class="fixed-side-nav" v-show="!showTypewriterScreen" @wheel="handleNavWheel">
      <div class="nav-line"></div>
      <div class="nav-items">
        <div 
          class="nav-item" 
          :class="{ 'active': mainScreenPosition === 'upper', 'dimmed': mainScreenPosition === 'lower' }"
          @click="scrollToMainScreenPosition('upper')"
        >
          <span class="nav-label">等一会</span>
          <span class="nav-badge">稍等</span>
        </div>
        <div 
          class="nav-item" 
          :class="{ 'active': mainScreenPosition === 'lower', 'dimmed': mainScreenPosition === 'upper' }"
          @click="scrollToMainScreenPosition('lower')"
        >
          <span class="nav-label">在线等</span>
          <span class="nav-badge">即刻</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>

export default {
  name: 'Connect',
  data() {
    return {
      // 完整文字内容
      fullText: '',
      // 当前显示的文字
      displayedText: '',
      // 当前打字索引
      currentIndex: 0,
      // 打字间隔（毫秒）- 变快
      typeSpeed: 100,
      // 打字定时器
      typeTimer: null,
      // 是否显示光标
      showCursor: true,
      // 加载状态
      loading: false,
      // 错误信息
      error: null,
      // API地址
      apiUrl: '/api/quote',
      // 用户称呼
      userName: '',
      // 用户电话
      userPhone: '',
      // 用户公司
      userCompany: '',
      // 用户输入的信息
      userMessage: '',
      // 是否已提交
      isSubmitted: false,
      // 提交中状态
      submitting: false,
      // 是否提交成功
      isSubmitSuccess: false,
      // 提交API地址
      submitApiUrl: '/api/contact',
      // 当前屏幕：'typewriter' | 'input' | 'contact'
      currentScreen: 'typewriter',
      // 当前屏幕索引：0=打字机, 1=输入, 2=联系
      currentScreenIndex: 0,
      // 是否在滚动动画中（防止重复触发）
      isScrolling: false,
      // 触摸起始位置（用于移动端滑动）
      touchStartY: 0,
      // 触摸结束位置
      touchEndY: 0,
      // 打字机是否已完成（用于控制自动翻页）
      typingComplete: false,
      // 是否显示渐出遮罩
      showFadeOverlay: false,
      // 是否显示打字机屏幕
      showTypewriterScreen: true,
      // 当前在第二屏中的位置：'upper' = 上半部分(用户信息), 'lower' = 下半部分(公司信息)
      mainScreenPosition: 'upper',
      // 堆叠卡片偏移量
      upperCardOffset: 140,
      lowerCardOffset: 490,
      // 卡片高度
      cardHeight: 350,
      // 滚动进度 (0-1)
      scrollProgress: 0,
      // 触摸当前偏移
      touchOffset: 0,
      // 社交媒体平台链接（与Footer.vue保持一致）
      socialPlatforms: [
        { name: '小红书', icon: require('@/assets/xiaohongshu.svg'), link: 'https://www.xiaohongshu.com/user/profile/5e4260120000000001000a6c' },
        { name: '朴象', icon: require('@/assets/puxiang.svg'), link: 'https://www.puxiang.com/oaimdesign/gallery' },
        { name: 'Behance', icon: require('@/assets/behance.svg'), link: 'https://www.behance.net/muelmuel2' },
        { name: 'Instagram', icon: require('@/assets/insgram.svg'), link: 'https://www.instagram.com/oaim_design' },
        { name: '站酷', icon: require('@/assets/zk.svg'), link: 'https://www.zcool.com.cn/u/23068053' }
      ]
    }
  },
  computed: {
    // 上方卡片的翻转角度：向上滚动离开中间时向前翻转
    upperCardRotateX() {
      // scrollProgress: 0 = 显示上方卡片, 1 = 显示下方卡片
      // 当scrollProgress增加时，上方卡片向上移动并翻转
      return this.scrollProgress * 15 // 最大翻转15度
    },
    // 下方卡片的翻转角度：从下方进入中间时向后翻转
    lowerCardRotateX() {
      // 当scrollProgress减少时，下方卡片向下移动并翻转
      return (1 - this.scrollProgress) * -15 // 最大翻转15度
    },
    // 圆柱翻转效果：表单和公司信息在同一个圆柱上
    // 总共8行，表单4行(0-3) + 公司信息4行(4-7)
    // scrollProgress=0时表单中心在0度，scrollProgress=1时公司信息中心在0度
    getInputRowAngle() {
      const angleStep = 4  // 每行间隔4度（更圆润）
      const scrollRotation = 16  // 圆柱旋转总量 (4行 * 4度)
      // 表单行的角度：基础位置 + 滚动旋转
      return {
        0: 1.5 * angleStep + this.scrollProgress * scrollRotation,   // 称谓：最上方
        1: 0.5 * angleStep + this.scrollProgress * scrollRotation,   // 电话
        2: -0.5 * angleStep + this.scrollProgress * scrollRotation,  // 公司
        3: -1.5 * angleStep + this.scrollProgress * scrollRotation   // 信息：最下方
      }
    },
    // 公司信息行的角度（在圆柱上紧接表单下方）
    getInfoRowAngle() {
      const angleStep = 4
      const scrollRotation = 16
      // 公司信息行的角度：基础位置 + 滚动旋转
      return {
        0: -2.5 * angleStep + this.scrollProgress * scrollRotation,  // 标题：紧接表单
        1: -3.5 * angleStep + this.scrollProgress * scrollRotation,  // 电话
        2: -4.5 * angleStep + this.scrollProgress * scrollRotation,  // 邮箱
        3: -5.5 * angleStep + this.scrollProgress * scrollRotation   // 地址：最下方
      }
    }
  },
  mounted() {
    // 组件挂载时获取数据
    this.fetchQuote()
    // 添加滚动监听
    window.addEventListener('scroll', this.handleScroll)
    // 添加滚轮事件监听（翻页效果）
    this.connectPage = document.querySelector('.connect-page')
    if (this.connectPage) {
      this.connectPage.addEventListener('wheel', this.handleWheel, { passive: false })
      // 添加触摸事件监听（移动端滑动支持）
      this.connectPage.addEventListener('touchstart', this.handleTouchStart, { passive: true })
      this.connectPage.addEventListener('touchend', this.handleTouchEnd, { passive: true })
    }
  },
  beforeUnmount() {
    // 清理定时器
    this.clearTypeTimer()
    // 移除滚动监听
    window.removeEventListener('scroll', this.handleScroll)
    // 移除滚轮事件监听
    if (this.connectPage) {
      this.connectPage.removeEventListener('wheel', this.handleWheel)
      // 移除触摸事件监听
      this.connectPage.removeEventListener('touchstart', this.handleTouchStart)
      this.connectPage.removeEventListener('touchend', this.handleTouchEnd)
    }
  },
  methods: {
    // 从后台获取名言
    async fetchQuote() {
      this.loading = true
      this.error = null
      this.displayedText = ''
      this.currentIndex = 0
      this.clearTypeTimer()
      
      try {
        // 这里替换为实际的后台API地址
        // const response = await fetch(this.apiUrl)
        // const data = await response.json()
        // this.fullText = data.text || data.quote || data.message
        
        // 模拟API调用，实际使用时删除
        const data = await this.mockFetchQuote()
        this.fullText = data.text
        
        // 开始打字效果
        this.startTypewriter()
      } catch (err) {
        console.error('获取数据失败:', err)
        this.error = '数据加载失败，请稍后重试'
        // 使用默认文字
        this.fullText = '实践是检验真理的唯一标准'
        this.startTypewriter()
      } finally {
        this.loading = false
      }
    },
    
    // 模拟API调用
    mockFetchQuote() {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            text: '实践是检验真理的唯一标准'
          })
        }, 500)
      })
    },
    
    // 开始打字效果
    startTypewriter() {
      // 如果已经在第二屏或之后，不重新开始打字
      if (this.currentScreenIndex > 0) return

      this.typingComplete = false
      this.clearTypeTimer()
      this.typeTimer = setInterval(() => {
        if (this.currentIndex < this.fullText.length) {
          this.displayedText += this.fullText.charAt(this.currentIndex)
          this.currentIndex++
        } else {
          // 打字完成，停止定时器
          this.clearTypeTimer()
          this.typingComplete = true
          // 停留1秒后开始交叉淡入淡出
          setTimeout(() => {
            this.showTypewriterScreen = false
          }, 1000)
        }
      }, this.typeSpeed)
    },
    
    // 清理打字定时器
    clearTypeTimer() {
      if (this.typeTimer) {
        clearInterval(this.typeTimer)
        this.typeTimer = null
      }
    },
    
    // 提交信息到后端
    async submitMessage() {
      if (this.submitting) return
      
      this.submitting = true
      
      try {
        const response = await fetch(this.submitApiUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: this.userName.trim(),
            phone: this.userPhone.trim(),
            company: this.userCompany.trim(),
            message: this.userMessage.trim(),
            timestamp: new Date().toISOString()
          })
        })
        
        if (response.ok) {
          this.isSubmitted = true
          this.isSubmitSuccess = true
        } else {
          alert('发送失败，请稍后重试')
        }
      } catch (err) {
        console.error('提交信息失败:', err)
        alert('发送失败，请稍后重试')
      } finally {
        this.submitting = false
      }
    },
    
    // 滚动到顶部（打字机效果）
    scrollToTop() {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    
    // 滚动到输入区域
    scrollToInput() {
      this.$refs.inputScreen?.scrollIntoView({ behavior: 'smooth' })
    },
    
    // 处理滚动事件，更新当前屏幕状态
    handleScroll() {
      const scrollY = window.scrollY
      const windowHeight = window.innerHeight

      const inputScreen = this.$refs.inputScreen

      if (!inputScreen) return

      const inputTop = inputScreen.offsetTop

      // 判断当前在哪个屏幕
      if (scrollY < inputTop - windowHeight / 2) {
        this.currentScreen = 'typewriter'
        this.currentScreenIndex = 0
      } else {
        this.currentScreen = 'input'
        this.currentScreenIndex = 1
      }
    },

    // 处理滚轮事件（翻页效果）
    handleWheel(e) {
      // 如果在滚动动画中，阻止默认行为
      if (this.isScrolling) {
        e.preventDefault()
        return
      }

      const delta = e.deltaY
      // 设置一个较小的阈值，让轻微滚动就能触发翻页
      const threshold = 10

      if (Math.abs(delta) < threshold) return

      e.preventDefault()

      // 在第一屏时，滚轮控制屏幕切换
      if (this.currentScreenIndex === 0) {
        if (delta > 0) {
          // 向下滚动，翻到第二屏
          this.scrollToScreen(1)
        }
      }
      // 在第二屏时，滚轮控制由选择器自己处理
    },

    // 滚动到指定屏幕
    scrollToScreen(index) {
      if (this.isScrolling) return

      this.isScrolling = true
      const screens = ['typewriter', 'input']
      const targetScreen = screens[index]

      // 如果返回到第一屏，重置并重新开始打字
      if (index === 0) {
        this.currentIndex = 0
        this.displayedText = ''
        this.typingComplete = false
        // 重置翻转状态
        this.mainScreenPosition = 'upper'
        // 延迟一点再开始打字，让页面滚动完成
        setTimeout(() => {
          this.startTypewriter()
        }, 400)
      }

      if (targetScreen === 'typewriter') {
        this.scrollToTop()
      } else if (targetScreen === 'input') {
        this.scrollToInput()
      }

      // 更新当前索引
      this.currentScreenIndex = index
      this.currentScreen = targetScreen

      // 滚动动画完成后解除锁定（800ms 后）
      setTimeout(() => {
        this.isScrolling = false
      }, 800)
    },

    // 处理触摸开始事件（移动端）
    handleTouchStart(e) {
      this.touchStartY = e.touches[0].clientY
    },

    // 处理触摸结束事件（移动端）
    handleTouchEnd(e) {
      if (this.isScrolling) return

      this.touchEndY = e.changedTouches[0].clientY
      const deltaY = this.touchStartY - this.touchEndY
      // 设置一个较小的阈值，让轻微滑动就能触发翻页
      const threshold = 30

      if (Math.abs(deltaY) < threshold) return

      // 在第一屏时，滑动控制屏幕切换
      if (this.currentScreenIndex === 0) {
        if (deltaY > 0) {
          // 向上滑动，翻到第二屏
          this.scrollToScreen(1)
        }
      }
      // 在第二屏时，滑动控制由选择器自己处理
    },

    // 滚动到第二屏的指定位置（上半部分或下半部分）
    scrollToMainScreenPosition(position) {
      this.mainScreenPosition = position
      if (position === 'upper') {
        this.scrollProgress = 0
        this.upperCardOffset = 140
        this.lowerCardOffset = 490
      } else if (position === 'lower') {
        this.scrollProgress = 1
        this.upperCardOffset = 140 - this.cardHeight
        this.lowerCardOffset = 490 - this.cardHeight
      }
    },

    // 更新卡片位置
    updateCardPositions(progress) {
      // progress: 0 = 显示上方卡片, 1 = 显示下方卡片
      this.scrollProgress = Math.max(0, Math.min(1, progress))
      
      // 上方卡片：从 140 移动到 140-cardHeight
      this.upperCardOffset = 140 - this.scrollProgress * this.cardHeight
      
      // 下方卡片：从 490 移动到 490-cardHeight
      this.lowerCardOffset = 490 - this.scrollProgress * this.cardHeight
    },

    // 堆叠容器滚轮事件
    handleStackWheel(e) {
      e.preventDefault()
      const delta = e.deltaY
      const sensitivity = 0.002
      
      const newProgress = this.scrollProgress + delta * sensitivity
      this.updateCardPositions(newProgress)
      
      // 更新当前位置状态
      if (this.scrollProgress < 0.3) {
        this.mainScreenPosition = 'upper'
      } else if (this.scrollProgress > 0.7) {
        this.mainScreenPosition = 'lower'
      }
    },

    // 堆叠容器触摸开始
    handleStackTouchStart(e) {
      this.touchStartY = e.touches[0].clientY
      this.touchOffset = this.scrollProgress
    },

    // 堆叠容器触摸移动
    handleStackTouchMove(e) {
      const deltaY = e.touches[0].clientY - this.touchStartY
      const sensitivity = 0.003
      const newProgress = this.touchOffset - deltaY * sensitivity
      this.updateCardPositions(newProgress)
    },

    // 堆叠容器触摸结束
    handleStackTouchEnd() {
      // 根据进度吸附到最近的位置
      if (this.scrollProgress < 0.5) {
        this.scrollToMainScreenPosition('upper')
      } else {
        this.scrollToMainScreenPosition('lower')
      }
    },

    // 右侧导航滚轮事件
    handleNavWheel(e) {
      e.preventDefault()
      const delta = e.deltaY
      const sensitivity = 0.01

      const newProgress = this.scrollProgress + delta * sensitivity
      this.updateCardPositions(newProgress)
      
      // 更新当前位置状态
      if (this.scrollProgress < 0.3) {
        this.mainScreenPosition = 'upper'
      } else if (this.scrollProgress > 0.7) {
        this.mainScreenPosition = 'lower'
      }
    }
  }
}
</script>

<style scoped>
.connect-page {
  background-color: #ffffff;
}

/* 全屏区域 */
.screen {
  min-height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

/* 打字机效果屏幕 */
.typewriter-screen {
  flex-direction: column;
  padding: 80px 20px;
}

.typewriter-wrapper {
  text-align: center;
  padding: 40px;
}

.typewriter-text {
  font-size: 48px;
  font-weight: 300;
  color: #000000;
  line-height: 1.6;
  letter-spacing: 8px;
  font-family: 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', Arial, sans-serif;
  min-height: 80px;
}

/* 加载状态 */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #000000;
  font-size: 14px;
}

.loading-spinner {
  width: 32px;
  height: 32px;
  border: 2px solid #e0e0e0;
  border-top: 2px solid #000000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 错误状态 */
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  color: #ff6b6b;
  font-size: 14px;
}

.retry-btn {
  padding: 8px 24px;
  background-color: #000000;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s ease;
}

.retry-btn:hover {
  background-color: #333333;
}

/* 平板端适配 */
@media (max-width: 1024px) {
  .typewriter-text {
    font-size: 36px;
    letter-spacing: 6px;
  }
}

/* 手机端适配 */
@media (max-width: 768px) {
  .connect-page {
    padding: 60px 16px 16px;
  }
  
  .typewriter-wrapper {
    padding: 20px;
  }
  
  .typewriter-text {
    font-size: 24px;
    letter-spacing: 4px;
    line-height: 1.8;
    min-height: 60px;
  }
}

/* 小屏手机适配 */
@media (max-width: 480px) {
  .typewriter-text {
    font-size: 20px;
    letter-spacing: 3px;
  }
}

/* 主屏幕样式（合并后的第二屏） */
.main-screen {
  flex-direction: column;
  padding: 0;
}

.screen-content {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80px 0;
  box-sizing: border-box;
}

/* 堆叠卡片容器 */
.stack-container {
  position: relative;
  width: 100%;
  max-width: 1000px;
  height: 600px;
  overflow: hidden;
  perspective: 1000px;
}

/* 堆叠卡片 */
.stack-card {
  position: absolute;
  left: 0;
  right: 0;
  padding: 0 40px;
  box-sizing: border-box;
  transition: transform 0.3s ease-out, opacity 0.3s ease-out, filter 0.3s ease-out;
  transform-style: preserve-3d;
}

.stack-card-upper {
  top: 0;
  z-index: 2;
}

.stack-card-lower {
  top: 0;
  z-index: 1;
}

/* iOS picker风格：卡片在中间时高亮，离开中间时置灰缩小+翻转 */
.stack-card.highlighted {
  opacity: 1;
  filter: none;
  transform-origin: center center;
}

.stack-card.dimmed {
  opacity: 0.4;
  filter: grayscale(50%);
}

/* 上方卡片置灰时向后翻转（向上滚动离开中间） */
.stack-card-upper.dimmed {
  transform-origin: center bottom;
}

/* 下方卡片置灰时向前翻转（从下方进入中间） */
.stack-card-lower.dimmed {
  transform-origin: center top;
}

/* 高亮卡片内的内容样式 */
.stack-card.highlighted .form-section,
.stack-card.highlighted .company-info-section {
  transform: scale(1);
}

.stack-card.highlighted .form-input {
  color: #000000;
  border-color: #cccccc;
}

.stack-card.highlighted .submit-btn {
  background-color: #000000;
  color: #ffffff;
}

.stack-card.highlighted .info-title {
  color: #000000;
}

.stack-card.highlighted .info-value {
  color: #333333;
}

.stack-card.highlighted .info-label {
  color: #666666;
}

/* 置灰卡片内的内容样式 */
.stack-card.dimmed .form-section,
.stack-card.dimmed .company-info-section {
  transform: scale(0.95);
}

.stack-card.dimmed .form-input {
  color: #999999;
  border-color: #e0e0e0;
}

.stack-card.dimmed .submit-btn {
  background-color: #cccccc;
  color: #999999;
}

.stack-card.dimmed .info-title {
  color: #999999;
}

.stack-card.dimmed .info-value {
  color: #aaaaaa;
}

.stack-card.dimmed .info-label {
  color: #cccccc;
}

/* 卡片渐变遮罩 - iOS picker风格 */
.stack-fade-top,
.stack-fade-bottom {
  position: absolute;
  left: 0;
  right: 0;
  height: 100px;
  pointer-events: none;
  z-index: 10;
}

.stack-fade-top {
  top: 0;
  background: linear-gradient(to bottom,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.8) 30%,
    rgba(255, 255, 255, 0) 100%
  );
}

.stack-fade-bottom {
  bottom: 0;
  background: linear-gradient(to top,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.8) 30%,
    rgba(255, 255, 255, 0) 100%
  );
}

/* 内容容器 - 居中并限制宽度 */
.form-section,
.company-info-section {
  width: 100%;
  max-width: 1000px;
  transition: transform 0.3s ease-out;
}

/* 表单区域 */
.form-section {
  margin-bottom: 40px;
}

.form-wrapper {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* 输入框圆柱翻转容器 */
.input-cylinder {
  width: 100%;
  transition: transform 0.3s ease-out;
  transform-style: preserve-3d;
}

.form-input {
  width: 100%;
  padding: 12px 16px;
  font-size: 16px;
  color: #000000;
  background-color: #f5f5f5;
  border: 1px solid #e0e0e0;
  border-radius: 0;
  outline: none;
  transition: border-color 0.3s ease, background-color 0.3s ease;
  box-sizing: border-box;
  backface-visibility: hidden;
}

.form-input:focus {
  border-color: #cccccc;
  background-color: #ffffff;
}

.submit-btn {
  align-self: flex-end;
  padding: 12px 32px;
  background-color: #cccccc;
  color: #666666;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-top: 10px;
}

.submit-btn:hover {
  background-color: #999999;
  color: #ffffff;
}

.submit-btn:disabled {
  background-color: #e0e0e0;
  cursor: not-allowed;
}

/* 成功状态背景 */
.success-bg {
  background-color: #000000;
}

/* 公司联系信息区域 */
.company-info-section {
  background-color: #f5f5f5;
  padding: 30px 40px;
  border-radius: 8px;
}

.company-info {
  width: 100%;
}

/* 信息圆柱翻转容器 */
.info-cylinder {
  width: 100%;
  transition: transform 0.3s ease-out;
  transform-style: preserve-3d;
}

.success-message {
  text-align: center;
  padding: 16px 0;
  transition: all 0.3s ease;
}

.success-message p {
  font-size: 16px;
  color: #cccccc;
  margin: 0;
  transition: color 0.3s ease;
}

/* 成功状态样式 */
.success-state {
  background-color: #000000;
  padding: 24px;
  border-radius: 8px;
}

.success-state p {
  color: #ffffff;
  font-weight: 500;
}

/* 公司联系信息样式 */
.company-info {
  width: 100%;
  text-align: left;
}

.info-title {
  font-size: 28px;
  font-weight: 500;
  color: #000000;
  margin: 0 0 30px 0;
}

.info-item {
  font-size: 18px;
  color: #666666;
  margin-bottom: 12px;
  line-height: 1.8;
}

.info-label {
  color: #999999;
}

.info-value {
  color: #666666;
}

.social-links {
  display: flex;
  gap: 16px;
  margin-top: 30px;
}

.social-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0.7;
  transition: opacity 0.3s ease;
}

.social-icon:hover {
  opacity: 1;
}

.social-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* 版权信息样式 */
.copyright {
  margin-top: 2rem;
  font-size: 0.8rem;
  color: #000;
  font-weight: 300;
  letter-spacing: 0.05em;
}

/* 右侧固定竖轴导航样式 */
.fixed-side-nav {
  position: fixed;
  right: clamp(50px, 4vw, 60px);
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  height: 500px;
  z-index: 100;
}

.nav-items {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 60px;
  height: 100%;
  padding: 60px 0;
  width: 100%;
}

.nav-item {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  cursor: pointer;
  transition: opacity 0.3s ease;
  position: relative;
}

.nav-item:hover {
  opacity: 1;
}

.nav-label {
  font-size: 18px;
  color: #cccccc;
  transition: color 0.3s ease;
  white-space: nowrap;
  margin-right: 16px;
  text-align: right;
  min-width: 60px;
}

/* 选中状态的导航标签样式 */
.nav-item.active .nav-label {
  color: #000000;
}

.nav-line {
  position: absolute;
  left: 75%;
  top: 0;
  bottom: 0;
  width: 1px;
  background-color: #000000;
  transform: translateX(-50%);
}

.nav-badge {
  padding: 3px 8px;
  border: 1px solid #000000;
  border-radius: 4px;
  font-size: 18px;
  color: #000000;
  background-color: #ffffff;
  transition: all 0.3s ease;
  white-space: nowrap;
}

/* 响应式适配 */
@media (max-width: 1440px) {
  .fixed-side-nav {
    height: 450px;
  }
  
  .nav-label {
    font-size: 16px;
  }
  
  .nav-badge {
    font-size: 16px;
    padding: 5px 14px;
  }
}

@media (max-width: 1280px) {
  .fixed-side-nav {
    height: 400px;
  }

  .nav-items {
    gap: 50px;
  }

  .nav-label {
    font-size: 15px;
    margin-right: 12px;
  }

  .nav-badge {
    font-size: 15px;
    padding: 5px 12px;
  }

  .stack-container,
  .form-section,
  .company-info-section {
    max-width: 900px;
  }
}

@media (max-width: 1024px) {
  .fixed-side-nav {
    right: 30px;
    height: 350px;
  }

  .nav-items {
    gap: 40px;
  }

  .nav-label {
    font-size: 14px;
    margin-right: 10px;
  }

  .nav-badge {
    font-size: 14px;
    padding: 4px 10px;
  }

  .stack-container,
  .form-section,
  .company-info-section {
    max-width: 800px;
  }
}

@media (max-width: 768px) {
  .connect-page {
    padding: 60px 16px 16px;
  }

  .typewriter-wrapper {
    padding: 20px;
  }

  .typewriter-text {
    font-size: 24px;
    letter-spacing: 4px;
    line-height: 1.8;
    min-height: 60px;
  }

  .screen-content {
    padding: 40px 20px;
    min-height: auto;
  }

  .stack-container,
  .form-section,
  .company-info-section {
    max-width: 100%;
  }

  .stack-container {
    height: 600px;
  }

  .stack-card {
    padding: 0 20px;
  }

  .form-section {
    margin-bottom: 30px;
  }

  .form-input {
    width: 100%;
  }

  .submit-btn {
    align-self: center;
  }

  .company-info {
    text-align: center;
  }

  .company-info-section {
    padding: 20px;
  }

  .social-links {
    justify-content: center;
  }

  .copyright {
    font-size: 0.7rem;
  }

  /* 移动端竖轴导航移到顶部 */
  .fixed-side-nav {
    position: fixed;
    top: 80px;
    right: auto;
    left: 50%;
    transform: translateX(-50%);
    height: auto;
    width: auto;
    display: flex;
  }

  .nav-line {
    display: none;
  }

  .nav-items {
    flex-direction: row;
    gap: 20px;
    padding: 0;
    height: auto;
  }

  .nav-item {
    background-color: transparent;
  }

  .nav-label {
    font-size: 14px;
    margin-right: 8px;
  }

  /* 移动端选中状态 */
  .nav-item.active .nav-label {
    color: #000000;
  }

  .nav-badge {
    font-size: 14px;
    padding: 4px 12px;
  }
}

@media (max-width: 480px) {
  .typewriter-text {
    font-size: 20px;
    letter-spacing: 3px;
  }
  
  .nav-items {
    gap: 15px;
  }
  
  .nav-label {
    font-size: 12px;
    margin-right: 6px;
  }

  /* 小屏手机选中状态 */
  .nav-item.active .nav-label {
    color: #000000;
  }
  
  .nav-badge {
    font-size: 12px;
    padding: 3px 10px;
  }
}

/* 交叉淡入淡出屏幕样式 - 让两个屏幕重叠 */
.cross-fade-screen {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  min-height: 100vh;
}

/* 交叉淡入淡出动画 - 1秒过渡 */
.cross-fade-enter-active,
.cross-fade-leave-active {
  transition: opacity 1s ease;
}

.cross-fade-enter-from,
.cross-fade-leave-to {
  opacity: 0;
}

.cross-fade-enter-to,
.cross-fade-leave-from {
  opacity: 1;
}

/* 导航项置灰样式 */
.nav-item.dimmed .nav-label {
  color: #cccccc;
}

.nav-item.dimmed .nav-badge {
  border-color: #cccccc;
  color: #cccccc;
  background-color: #f5f5f5;
}

/* 减少运动偏好 */
@media (prefers-reduced-motion: reduce) {
  .loading-spinner {
    animation: none;
  }

  .cross-fade-enter-active,
  .cross-fade-leave-active {
    transition: none;
  }

  .stack-card {
    transition: none;
  }

  .form-section,
  .company-info-section {
    transition: none;
  }

  .input-cylinder,
  .info-cylinder {
    transition: none;
  }
}
</style>
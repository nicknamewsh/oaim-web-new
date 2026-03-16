<template>
  <footer class="footer">
    <div class="footer-content container">
      <!-- 主要区域 -->
      <div class="footer-main d-flex flex-row align-center">        
        <!-- 左：社交媒体图标 -->
        <div class="footer-section footer-left">
          <div class="social-links">
            <a 
              v-for="social in socialPlatforms" 
              :key="social.name"
              :href="social.link"
              class="social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img :src="social.icon" :alt="social.name" class="social-icon">
            </a>
          </div>
        </div>

        <!-- 右：版权 -->
        <div class="footer-section footer-right">
          <a 
            href="https://beian.miit.gov.cn/" 
            target="_blank" 
            rel="noopener noreferrer"
            class="record-link"
          >
            备案号：苏ICP备2023023112号-1
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer',
  data() {
    return {
      socialPlatforms: [
        { name: '小红书', icon: require('@/assets/xiaohongshu.svg'), link: 'https://www.xiaohongshu.com/user/profile/5e4260120000000001000a6c' },
        { name: '朴象', icon: require('@/assets/puxiang.svg'), link: 'https://www.puxiang.com/oaimdesign/gallery' },
        { name: 'Behance', icon: require('@/assets/behance.svg'), link: 'https://www.behance.net/muelmuel2' },
        { name: 'Instagram', icon: require('@/assets/insgram.svg'), link: 'https://www.instagram.com/oaim_design' },
        { name: '站酷', icon: require('@/assets/zk.svg'), link: 'https://www.zcool.com.cn/u/23068053' }
      ]
    }
  }
}
</script>

<style scoped>
.footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: transparent;
  border-top: none;
  /* 上下间距保持原值，左右间距缩小为中等间距；整体往下移动6px */
  padding: calc(var(--nav-side-padding) + 6px) clamp(50px, 4vw, 60px) calc(var(--nav-side-padding) - 6px);
}

.footer-content {
  max-width: var(--container-max-width);
  padding-left: 0;
  padding-right: 0;
}

.footer-main {
  margin-bottom: 0rem;
}

/* 三等分区块 */
.footer-section {
  flex: 1;
  display: flex;
  align-items: center;
}

.footer-left {
  justify-content: flex-start;
  margin-top: 8px;
}

.footer-center {
  justify-content: center;
}

.footer-right {
  justify-content: flex-end;
}

.social-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
}

.social-link {
  display: flex;
  align-items: center;
  text-decoration: none;
  /* min-height: 44px; */
  /* min-width: 44px; */
}

.social-icon {
  width: 24px !important;
  height: 24px !important;
  max-width: 24px;
  max-height: 24px;
  min-width: 24px;
  min-height: 24px;
  filter: brightness(0);
  object-fit: cover;
  display: block;
}

.copyright,
.record-link {
  font-size: 0.8rem;
  color: #000;
  line-height: 1.5;
  margin-bottom: 0rem;
}

.record-link {
  font-size: 0.75rem;
  text-decoration: none;
  display: inline-flex;
  transform: translateY(2px);
}

/* 响应式设计 */
@media (min-width: 768px) {
  .social-links {
    gap: 0.3rem;
  }
}

/* 笔记本小屏适配 */
@media (max-width: 1280px) {
  .social-icon {
    width: 24px !important;
    height: 24px !important;
    max-width: 24px;
    max-height: 24px;
    min-width: 24px;
    min-height: 24px;
  }
}

/* 平板适配 */
@media (max-width: 1024px) {
  .copyright,
  .record-link {
    font-size: 0.75rem;
  }
}

@media (max-width: 768px) {
  /* --nav-side-padding 已自动切换为移动端值，四边间距自动调整 */
  .footer-main {
    flex-wrap: wrap;
    margin-bottom: 0;
    gap: 0.2rem 0;
  }

  /* 图标占满第一行 */
  .footer-left {
    flex: 0 0 100%;
  }

  /* 备案号和版权各占第二行一半 */
  .footer-center,
  .footer-right {
    flex: 1;
  }

  .footer-center {
    justify-content: flex-start;
  }
  
  .social-links {
    gap: 0.15rem;
  }

  .social-icon {
    width: 20px !important;
    height: 20px !important;
    max-width: 20px;
    max-height: 20px;
    min-width: 20px;
    min-height: 20px;
  }
  
  .copyright,
  .record-link {
    font-size: 0.65rem;
  }
}

@media (max-width: 480px) {
  .social-links {
    gap: 0.1rem;
  }

  .social-icon {
    width: 16px !important;
    height: 16px !important;
    max-width: 16px;
    max-height: 16px;
    min-width: 16px;
    min-height: 16px;
  }
  
  .copyright,
  .record-link {
    font-size: 0.6rem;
  }
}

/* 平板横屏优化 */
@media (min-width: 768px) and (max-width: 1024px) and (orientation: landscape) {
  .footer-main {
    gap: 2rem;
  }
  

}

/* 暗色模式支持 */
@media (prefers-color-scheme: dark) {
  .footer {
    background-color: transparent;
    border-top: none;
  }
  
  .social-icon {
    filter: brightness(0); /* 使图标显示为黑色 */
  }
  
  .copyright,
  .record-link {
    color: #000;
  }
}

/* 确保触摸区域足够大 */
.social-link {
  /* min-height: 40px; */
  min-width: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start; /* 图标靠左对齐，与 header logo 左边距一致 */
}

.record-link {
  /* min-height: 44px; */
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* 确保文字不会换行 */
.copyright,
.record-link {
  white-space: nowrap;
}

/* 确保在非常小的屏幕上也不会换行 */
@media (max-width: 350px) {
  .social-links {
    gap: 0.75rem;
  }
  
  .social-icon {
    width: 34px !important;
    height: 34px !important;
    max-width: 34px;
    max-height: 34px;
    min-width: 34px;
    min-height: 34px;
  }
  
  .copyright,
  .record-link {
    font-size: 0.7rem;
    white-space: normal;
  }
}
</style>
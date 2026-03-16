<template>
  <div class="category-navigation-wrapper">
    <div class="category-navigation">
      <div class="category-tabs">
          <button 
            v-for="category in categories" 
            :key="category.id"
            class="category-tab"
            :class="{ 'active': activeCategory === category.id }"
            @click="selectCategory(category.id)"
          >
            {{ category.name }}
          </button>
        </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProjectNavigation',
  props: {
    activeCategory: {
      type: String,
      default: 'collection'
    },
    headerVisible: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      categories: [
        { id: 'collection', name: '集合' },
        { id: 'medical', name: '医疗' },
        { id: 'electronics', name: '电子' },
        { id: 'fluid', name: '流动' },
        { id: 'kitchen', name: '厨房' },
        { id: 'stationery', name: '文具' },
        { id: 'brand', name: '品牌' }
      ]
    }
  },
  methods: {
    selectCategory(categoryId) {
      this.$emit('category-change', categoryId)
    }
  }
}
</script>

<style scoped>
/* 导航包装器 */
.category-navigation-wrapper {
  position: relative;
}

/* 分类导航样式 - 与案例卡片底色一致 */
.category-navigation {
  position: relative;
  z-index: 100;
  background-color: #fafafa;
}

.category-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  padding: 1.5rem var(--page-padding, 120px);
  justify-content: center;
}

.category-tab {
  padding: 0.75rem 1rem;
  background-color: transparent;
  border: none;
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  font-size: 0.95rem;
  font-weight: 400;
  color: #999;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.category-tab:hover {
  color: #333;
}

.category-tab.active {
  background-color: transparent;
  border: none;
  color: #000;
  font-weight: 400;
}

/* 响应式设计 */
/* 笔记本小屏适配 */
@media (max-width: 1280px) {
  .category-tabs {
    gap: 0.7rem;
  }
  
  .category-tab {
    font-size: 0.9rem;
    padding: 0.65rem 0.85rem;
  }
}

/* 平板适配 */
@media (max-width: 1024px) {
  .category-tabs {
    gap: 0.6rem;
    padding: 1.5rem var(--page-padding, 120px) 0;
  }
  
  .category-tab {
    font-size: 0.85rem;
    padding: 0.6rem 0.8rem;
  }
}

@media (max-width: 767px) {
  .category-tabs {
    justify-content: center;
    gap: 0.4rem;
    padding: 1rem var(--page-padding-sm, 40px) 0;
  }
  
  .category-tab {
    padding: 0.5rem 0.75rem;
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .category-tabs {
    gap: 0.3rem;
  }
  
  .category-tab {
    padding: 0.45rem 0.65rem;
    font-size: 0.95rem;
  }
}
</style>

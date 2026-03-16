<template>
  <div class="copyright-section">
    <div class="copyright-text">copyright © oaim design all rights reserved.</div>
  </div>
</template>

<script>
export default {
  name: 'Copyright'
}
</script>

<style scoped>
.copyright-section {
  padding: 1.5rem 0 1.5rem clamp(50px, 4vw, 60px);
  background-color: #fafafa;
}

.copyright-text {
  font-size: 0.8rem;
  color: #000;
  font-weight: 300;
  letter-spacing: 0.05em;
}

/* 响应式设计 */
@media (max-width: 767px) {
  .copyright-section {
    padding: 1rem 0 1rem clamp(14px, 3.5vw, 20px);
  }

  .copyright-text {
    font-size: 0.7rem;
  }
}

@media (max-width: 480px) {
  .copyright-section {
    padding: 0.75rem 0 0.75rem clamp(14px, 3.5vw, 20px);
  }

  .copyright-text {
    font-size: 0.65rem;
  }
}
</style>

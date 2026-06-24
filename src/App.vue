<template>
  <div class="app-layout">
    <!-- 全局吸顶主导航栏 -->
    <AppHeader />

    <!-- 路由主视图渲染区域（含渐隐淡入动画） -->
    <main class="main-body">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- 全局公共页脚 -->
    <AppFooter />
  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<style>
:root {
  --giant-blue: #004E9F;
  --giant-dark: #1a1a1a;
  --giant-gray: #f8f9fa;
  --giant-border: #e0e0e0;
  --header-height: 70px;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'PingFang SC', 'Helvetica Neue', Arial, sans-serif;
  color: #333;
  background-color: #fff;
  -webkit-font-smoothing: antialiased;
}

.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-body {
  flex: 1;
  margin-top: var(--header-height);
}

/* 全局路由切换动画 */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.25s ease;
}
.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
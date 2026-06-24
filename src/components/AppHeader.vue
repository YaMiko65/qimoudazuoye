<template>
  <header class="global-header">
    <div class="header-inner">
      <router-link to="/" class="brand-logo">
        GIANT <span class="sub-logo">BICYCLES</span>
      </router-link>

      <el-menu
        :default-active="activeMenu"
        mode="horizontal"
        router
        class="main-nav"
        background-color="transparent"
        text-color="#1a1a1a"
        active-text-color="#004E9F"
        :ellipsis="false"
      >
        <el-menu-item index="/">首页</el-menu-item>
        <el-menu-item index="/bikes">全系车款</el-menu-item>
        <el-menu-item index="/technology">核心科技</el-menu-item>
        <el-menu-item index="/gear">骑行装备</el-menu-item>
        <el-menu-item index="/stores">门店查找</el-menu-item>
        <el-menu-item index="/support">服务支持</el-menu-item>
      </el-menu>

      <div class="auth-zone">
        <el-dropdown v-if="userStore.isLoggedIn" @command="handleCommand" trigger="click">
          <span class="user-profile-link">
            <el-icon><User /></el-icon>
            {{ userStore.username }}
            <el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        
        <div v-else class="guest-links">
          <el-button type="text" @click="$router.push('/login')">登录</el-button>
          <el-button type="primary" size="small" @click="$router.push('/enroll')">注册</el-button>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '../store/user'

const route = useRoute()
const userStore = useUserStore()

const activeMenu = computed(() => route.path)

const handleCommand = (command) => {
  if (command === 'logout') {
    userStore.logout()
  }
}
</script>

<style scoped>
.global-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: var(--header-height);
  background-color: rgba(255, 255, 255, 0.96);
  box-shadow: 0 1px 10px rgba(0,0,0,0.05);
  z-index: 1000;
}
.header-inner {
  max-width: 1200px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}
.brand-logo {
  font-size: 22px;
  font-weight: 900;
  color: var(--giant-blue);
  text-decoration: none;
  letter-spacing: -0.5px;
}
.sub-logo {
  color: #555;
  font-weight: 300;
  font-size: 15px;
}
.main-nav {
  flex: 1;
  margin: 0 40px;
  border-bottom: none !important;
}
.user-profile-link {
  cursor: pointer;
  color: var(--giant-blue);
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 4px;
}
</style>
<template>
  <div class="index-container">
    <div class="hero-section">
      <div class="hero-content">
        <h1>RIDE UNLEASHED</h1>
        <p>释放无限骑行潜能，捷安特全新一代碳纤维战车强势来袭</p>
        <el-button type="primary" size="large" @click="$router.push('/bikes')">探索全系产品</el-button>
      </div>
    </div>
    
    <div class="features-wrapper">
      <div class="section-title">核心模块快捷入口</div>
      <el-row :gutter="20">
        <el-col :span="8" v-for="link in quickLinks" :key="link.path">
          <el-card class="link-card" @click="$router.push(link.path)" shadow="hover">
            <el-icon size="36" color="#004E9F"><component :is="link.icon"/></el-icon>
            <h3>{{ link.title }}</h3>
            <p>{{ link.desc }}</p>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup>
const quickLinks = [
  { title: '全系战车', desc: '查找适合您的公路、山地、碎石车', path: '/bikes', icon: 'Bicycle' },
  { title: '黑科技探秘', desc: '碳纤编织与车架几何空气动力学', path: '/technology', icon: 'Cpu' },
  { title: '专业客服', desc: '质保登记与线下技术维护预约', path: '/support', icon: 'Service' }
]
</script>

<style scoped>
.hero-section {
  height: 550px;
  background: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('/images/road.jpg') center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  text-align: center;
}
.hero-content h1 { font-size: 48px; margin-bottom: 20px; letter-spacing: 4px; }
.hero-content p { font-size: 18px; margin-bottom: 30px; }
.features-wrapper { max-width: 1200px; margin: 60px auto; padding: 0 20px; }
.section-title { font-size: 26px; font-weight: 800; text-align: center; margin-bottom: 40px; }
.link-card { text-align: center; padding: 20px; cursor: pointer; height: 100%; transition: transform 0.2s; }
.link-card:hover { transform: translateY(-5px); }
</style>
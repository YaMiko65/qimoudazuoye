<template>
  <div class="tech-page">
    <TechCanvas>
      <div class="tech-hero">
        <h2>GIANT CORE TECHNOLOGY</h2>
        <p>将复杂的材料力学转化为纯粹的速度推进器</p>
      </div>
    </TechCanvas>

    <div class="tech-content">
      <el-timeline>
        <el-timeline-item timestamp="Advanced SL" placement="top" type="primary">
          <el-card>
            <h4>最高阶碳纤编织科技</h4>
            <p>捷安特自产的高性能专业级碳纤维原材料在自家工厂精细编织，采用连续纤维技术大幅消除拼接触面缝隙，减轻重量的同时强化车架刚性矩。</p>
          </el-card>
        </el-timeline-item>
        <el-timeline-item timestamp="OverDrive" placement="top">
          <el-card>
            <h4>加大车首管操纵技术</h4>
            <p>提供前所未有的车头操控刚性。加大设计的轴承及锥形转向管，为冲刺及高速过弯提供无与伦比的极佳精准度。</p>
          </el-card>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<script setup>
import TechCanvas from '../components/TechCanvas.vue'
</script>

<style scoped>
.tech-page { width: 100%; min-height: 600px; }
.tech-hero { height: 250px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: var(--giant-dark); text-align: center; }
.tech-hero h2 { font-size: 32px; font-weight: 800; color: var(--giant-blue); margin-bottom: 10px; }
.tech-content { max-width: 800px; margin: 50px auto; padding: 0 20px; }
</style>
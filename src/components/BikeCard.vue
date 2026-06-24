<template>
  <el-card class="bike-card" :body-style="{ padding: '0px' }" shadow="hover">
    <div class="bike-image-box">
      <img v-if="bike.image" :src="bike.image" :alt="bike.name" class="bike-img" />
      <el-icon v-else size="50" class="bike-placeholder-icon"><Bicycle /></el-icon>
      <div class="bike-badge" v-if="bike.isNew">NEW</div>
    </div>
    
    <div class="bike-content">
      <div class="bike-meta">
        <span class="category-tag">{{ bike.series }}</span>
        <span class="price-tag">￥{{ bike.price.toLocaleString() }}</span>
      </div>
      <h3 class="bike-name">{{ bike.name }}</h3>
      <p class="bike-summary">{{ bike.summary }}</p>
      
      <!-- 支撑插槽加分项设计 -->
      <div class="card-action-slot">
        <slot name="action" :bike="bike">
          <el-button type="primary" size="small" class="w-100">查看详情</el-button>
        </slot>
      </div>
    </div>
  </el-card>
</template>

<script setup>
defineProps({
  bike: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.bike-card {
  border-radius: 8px;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--giant-border);
}
.bike-image-box {
  height: 180px;
  background-color: #f0f2f5;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  color: #ccc;
  overflow: hidden;
}
.bike-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.bike-placeholder-icon {
  font-size: 50px;
}
.bike-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: #ff4d4f;
  color: white;
  padding: 2px 8px;
  font-size: 11px;
  font-weight: bold;
  border-radius: 3px;
}
.bike-content {
  padding: 16px;
  flex: 1;
  display: flex;
  flex-direction: column;
}
.bike-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.category-tag {
  font-size: 12px;
  background: #e6f7ff;
  color: #1890ff;
  padding: 2px 6px;
  border-radius: 4px;
}
.price-tag {
  font-weight: 700;
  color: #ff4d4f;
}
.bike-name {
  margin: 0 0 8px 0;
  font-size: 16px;
  color: var(--giant-dark);
}
.bike-summary {
  font-size: 12px;
  color: #777;
  line-height: 1.5;
  margin: 0 0 16px 0;
  flex: 1;
}
.w-100 {
  width: 100%;
}
</style>
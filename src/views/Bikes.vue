<template>
  <div class="page-layout">
    <div class="filter-bar">
      <el-radio-group v-model="selectedCategory" size="large">
        <el-radio-button v-for="cat in bikeStore.categories" :key="cat" :label="cat" :value="cat" />
      </el-radio-group>
    </div>

    <el-row :gutter="20" class="card-grid">
      <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="bike in filteredBikes" :key="bike.id">
        <!-- 调用复用卡片 -->
        <BikeCard :bike="bike">
          <template #action="{ bike: targetBike }">
            <el-button type="primary" size="small" class="w-100" @click="handleBuy(targetBike)">
              立即预约试骑
            </el-button>
          </template>
        </BikeCard>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useBikeStore } from '../store/bike'
import BikeCard from '../components/BikeCard.vue'
import { ElMessage } from 'element-plus'

const bikeStore = useBikeStore()
const selectedCategory = ref('全部车系')

const filteredBikes = computed(() => {
  if (selectedCategory.value === '全部车系') return bikeStore.bikeList
  return bikeStore.bikeList.filter(b => b.category === selectedCategory.value)
})

const handleBuy = (bike) => {
  ElMessage.success(`已成功为您指派最近的门店处理【${bike.name}】的线下试骑登记！`)
}
</script>

<style scoped>
.page-layout { max-width: 1200px; margin: 40px auto; padding: 0 20px; }
.filter-bar { display: flex; justify-content: center; margin-bottom: 40px; }
.card-grid { min-height: 300px; }
.w-100 { width: 100%; }
</style>
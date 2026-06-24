<template>
  <div class="page-layout">
    <div class="banner">
      <h2>专业骑行装备系统</h2>
      <p>Race Day赛道竞赛系列 / Podium系列全套科技加持[cite: 14]</p>
    </div>

    <el-tabs type="border-card" class="gear-tabs">
      <el-tab-pane label="Race Day 竞赛系列">
        <el-row :gutter="20">
          <el-col :span="12">
            <h3>Race Day 核心短袖骑行裤[cite: 14]</h3>
            <p>定位：极致贴身剪裁，专为高强度竞赛打磨[cite: 14]。</p>
            <p>科技：TransTextura™ Plus 超干爽导湿科技排汗快干[cite: 14]。</p>
            <div class="price">￥598[cite: 14]</div>
          </el-col>
          <el-col :span="12">
            <h3>Elevate 高阶背带裤[cite: 14]</h3>
            <p>配备高端 EIT 减震衬垫，强效滤震，适应 6 小时超长途突围骑行[cite: 14]。</p>
            <div class="price">￥798[cite: 14]</div>
          </el-col>
        </el-row>
      </el-tab-pane>
      <el-tab-pane label="Podium 俱乐部系列">
        <h3>Podium 运动修身短袖[cite: 14]</h3>
        <p>定位：轻量化网眼材质[cite: 14]，适合车队俱乐部日常长途社交性骑行。</p>
        <div class="price">￥368</div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped>
.page-layout { max-width: 1200px; margin: 40px auto; padding: 0 20px; }
.banner { background: #333; color: white; padding: 40px; border-radius: 6px; margin-bottom: 30px; text-align: center; }
.gear-tabs { border-radius: 6px; overflow: hidden; }
.price { font-size: 20px; font-weight: bold; color: #ff4d4f; margin-top: 15px; }
</style>
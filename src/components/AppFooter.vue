<template>
  <footer class="global-footer">
    <div class="footer-inner">
      <el-row :gutter="40">
        <el-col :xs="24" :sm="12" :md="8">
          <h4 class="footer-title">GIANT BICYCLES</h4>
          <p class="footer-desc">前行没有终点。捷安特致力于通过高端骑行器材与贴心技术生态，陪伴每一位骑士打破风阻，探索无限可能。</p>
        </el-col>
        <el-col :xs="12" :sm="6" :md="8">
          <h4 class="footer-title">快捷防线</h4>
          <div class="footer-links">
            <router-link to="/bikes">车辆目录</router-link>
            <router-link to="/technology">核心科技技术</router-link>
            <router-link to="/support">售后质保服务</router-link>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6" :md="8">
          <h4 class="footer-title">互动连接</h4>
          <p class="footer-desc">全国客服热线：400-828-XXXX<br>周一至周日 09:00 - 18:00</p>
        </el-col>
      </el-row>
      <div class="footer-bottom">
        &copy; {{ new Date().getFullYear() }} Giant Bicycles. Vue3 高级重构实训平台.
      </div>
    </div>
  </footer>
</template>

<style scoped>
.global-footer {
  background-color: var(--giant-dark);
  color: #999;
  padding: 50px 0 20px 0;
  margin-top: auto;
}
.footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
.footer-title {
  color: #fff;
  margin-bottom: 20px;
  font-size: 16px;
}
.footer-desc {
  font-size: 13px;
  line-height: 1.8;
}
.footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.footer-links a {
  color: #999;
  text-decoration: none;
  font-size: 13px;
}
.footer-links a:hover {
  color: #fff;
}
.footer-bottom {
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #333;
  text-align: center;
  font-size: 12px;
}
</style>
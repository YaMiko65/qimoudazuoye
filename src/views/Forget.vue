<template>
  <div class="auth-box">
    <el-card class="auth-card">
      <h3>找回安全密码</h3>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="绑定电子邮箱" prop="email">
          <el-input v-model="form.email" placeholder="输入绑定的密保邮箱" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="w-100" @click="handleReset">发送重置密保链接</el-button>
        </el-form-item>
      </el-form>
      <div class="back-login">
        <router-link to="/login">返回登录</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref(null)
const form = reactive({ email: '' })
const rules = {
  email: [{ required: true, message: '邮箱不可为空', trigger: 'blur' }, { type: 'email', message: '格式错误', trigger: 'blur' }]
}

const handleReset = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('重置秘钥链接已成功下发至您的信箱，请在15分钟内激活！')
    }
  })
}
</script>

<style scoped>
.auth-box { height: 80vh; display: flex; align-items: center; justify-content: center; background: #f4f6f9; }
.auth-card { width: 400px; }
.auth-card h3 { text-align: center; margin-bottom: 25px; }
.w-100 { width: 100%; }
.back-login { text-align: center; margin-top: 15px; font-size: 13px; }
</style>
<template>
  <div class="auth-box">
    <el-card class="auth-card">
      <h3>GIANT 账户登录</h3>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="安全密码" prop="password">
          <el-input v-model="form.password" type="password" show-password />
        </el-form-item>
        <div class="options">
          <router-link to="/forget" class="link-item">忘记密码？</router-link>
        </div>
        <el-form-item>
          <el-button type="primary" class="w-100" @click="handleLogin">进入系统</el-button>
        </el-form-item>
      </el-form>
      <div class="switch-box">
        没有账号？<router-link to="/enroll">立即注册</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useUserStore } from '../store/user'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const router = useRouter()
const route = useRoute()
const formRef = ref(null)

const form = reactive({ username: '', password: '' })
const rules = {
  username: [{ required: true, message: '账号不能为空', trigger: 'blur' }],
  password: [{ required: true, message: '密码不能为空', trigger: 'blur' }]
}

const handleLogin = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      userStore.login(form.username)
      ElMessage.success('身份授权成功')
      const targetPath = route.query.redirect || '/'
      router.push(targetPath)
    }
  })
}
</script>

<style scoped>
.auth-box { height: 80vh; display: flex; align-items: center; justify-content: center; background: #f4f6f9; }
.auth-card { width: 400px; padding: 10px; }
.auth-card h3 { text-align: center; margin-bottom: 30px; color: var(--giant-blue); }
.options { display: flex; justify-content: flex-end; margin-bottom: 20px; }
.link-item { font-size: 13px; color: #666; text-decoration: none; }
.w-100 { width: 100%; background: var(--giant-blue); }
.switch-box { text-align: center; font-size: 13px; margin-top: 15px; }
</style>
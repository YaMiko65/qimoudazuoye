<template>
  <div class="auth-box">
    <el-card class="auth-card">
      <h3>创建车主俱乐部账号</h3>
      <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
        <el-form-item label="设定用户名" prop="username">
          <el-input v-model="form.username" />
        </el-form-item>
        <el-form-item label="登录密码" prop="password">
          <el-input v-model="form.password" type="password" />
        </el-form-item>
        <el-form-item label="重复确认密码" prop="repassword">
          <el-input v-model="form.repassword" type="password" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="w-100" @click="handleEnroll">提交注册</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'

const router = useRouter()
const formRef = ref(null)
const form = reactive({ username: '', password: '', repassword: '' })

const validatePass2 = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('两次输入密码不一致'))
  } else {
    callback()
  }
}

const rules = {
  username: [{ required: true, message: '必填', trigger: 'blur' }],
  password: [{ required: true, message: '必填', trigger: 'blur' }],
  repassword: [{ required: true, message: '必填', trigger: 'blur' }, { validator: validatePass2, trigger: 'blur' }]
}

const handleEnroll = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('注册成功，请登录！')
      router.push('/login')
    }
  })
}
</script>

<style scoped>
.auth-box { height: 80vh; display: flex; align-items: center; justify-content: center; background: #f4f6f9; }
.auth-card { width: 400px; }
.auth-card h3 { text-align: center; margin-bottom: 25px; }
.w-100 { width: 100%; }
</style>
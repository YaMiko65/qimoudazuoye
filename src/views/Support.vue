<template>
  <div class="page-layout">
    <h2>车主售后技术支持与反馈中心</h2>
    <p class="auth-notice">此页面受系统安全守卫全面保护（需登录才可提交）</p>

    <el-card class="form-card">
      <el-form ref="formRef" :model="supportForm" :rules="rules" label-position="top">
        <el-form-item label="车架专属流水序列号 (15位)" prop="sn">
          <el-input v-model="supportForm.sn" placeholder="请输入自行车五通底部的专属打刻钢印" />
        </el-form-item>
        <el-form-item label="技术故障/咨询诉求描述" prop="content">
          <el-input v-model="supportForm.content" type="textarea" :rows="4" placeholder="请详细阐述您遇到的技术或品质问题" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="submitForm">提交质保申请</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref(null)
const supportForm = reactive({ sn: '', content: '' })

const rules = reactive({
  sn: [{ required: true, message: '车架序列号不能为空', trigger: 'blur' }, { min: 15, max: 15, message: '必须为15位标准钢印长度', trigger: 'blur' }],
  content: [{ required: true, message: '请简要阐述您的情况', trigger: 'blur' }]
})

const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      ElMessage.success('您的质保服务工单已提交至捷安特大中华区技术总部后台中心！')
      supportForm.sn = ''
      supportForm.content = ''
    }
  })
}
</script>

<style scoped>
.page-layout { max-width: 700px; margin: 40px auto; padding: 0 20px; }
.auth-notice { color: #e6a23c; margin-bottom: 20px; font-size: 13px; }
.form-card { border-radius: 8px; }
</style>
<template>
  <div class="app-container">
    <el-card shadow="never">
      <el-table v-loading="loading" :data="list">
        <el-table-column label="配置项" prop="configKey" min-width="200" />
        <el-table-column label="配置值" prop="configValue" min-width="150" />
        <el-table-column label="描述" prop="description" min-width="250" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">
              编辑
            </el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 编辑弹窗 -->
    <Dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form ref="formRef" :model="formData" label-width="100px">
        <el-form-item label="配置值" required>
          <el-input v-model="formData.configValue" placeholder="请输入配置值" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="formData.description" placeholder="描述" :disabled="true" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确认</el-button>
      </template>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { getAgencyConfigList, saveAgencyConfig } from '@/api/agency/user'
import { messageSuccess, messageError } from '@/utils'
import type { AgencyConfigVO } from '@/types/agency'

const loading = ref(false)
const list = ref<AgencyConfigVO[]>([])

const dialogVisible = ref(false)
const dialogTitle = ref('')
const formData = ref<AgencyConfigVO>({
  id: undefined,
  configKey: '',
  configValue: '',
  description: ''
})

/** 查询列表 */
function getList() {
  loading.value = true
  getAgencyConfigList()
    .then((res) => {
      if (res.code === 0) {
        // 后端返回的是数组格式
        list.value = res.data || []
      } else {
        messageError(res.msg || '查询列表失败')
      }
    })
    .catch((error) => {
      console.error('查询列表失败:', error)
      messageError('查询列表失败')
    })
    .finally(() => {
      loading.value = false
    })
}

/** 编辑 */
function handleEdit(row: AgencyConfigVO) {
  formData.value = { ...row }
  dialogTitle.value = '编辑配置'
  dialogVisible.value = true
}

/** 提交 */
function handleSubmit() {
  saveAgencyConfig(formData.value)
    .then((res) => {
      if (res.code === 0) {
        messageSuccess('保存成功')
        dialogVisible.value = false
        getList()
      } else {
        messageError(res.msg || '保存失败')
      }
    })
    .catch((error) => {
      console.error('保存配置失败:', error)
      messageError('保存配置失败')
    })
}

onMounted(() => {
  getList()
})
</script>

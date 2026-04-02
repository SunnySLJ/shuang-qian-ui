<template>
  <div class="app-container">
    <doc-alert title="积分分配文档" url="https://doc.iocoder.cn/agency/point/" />

    <!-- 钱包信息卡片 -->
    <el-card shadow="never" class="mb-4">
      <template #header>
        <div class="flex items-center justify-between">
          <span class="text-lg font-bold">我的积分钱包</span>
          <el-button type="primary" @click="handleRefresh">
            <Icon icon="ep:refresh" /> 刷新
          </el-button>
        </div>
      </template>
      <el-descriptions :column="4" border>
        <el-descriptions-item label="可用积分">
          <span class="text-2xl font-bold text-primary">{{ wallet.balance || 0 }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="冻结积分">
          {{ wallet.frozenBalance || 0 }}
        </el-descriptions-item>
        <el-descriptions-item label="累计分配">
          {{ wallet.totalDistributed || 0 }}
        </el-descriptions-item>
        <el-descriptions-item label="累计获得">
          {{ wallet.totalReceived || 0 }}
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 分配积分表单 -->
    <el-card shadow="never" class="mb-4">
      <template #header>
        <span class="text-lg font-bold">分配积分</span>
      </template>
      <el-form
        ref="distributeFormRef"
        :model="distributeForm"
        :rules="distributeFormRules"
        label-width="100px"
      >
        <el-form-item label="用户 ID" prop="userId">
          <el-input
            v-model="distributeForm.userId"
            placeholder="请输入要分配积分的用户 ID"
            style="width: 300px"
          />
        </el-form-item>
        <el-form-item label="积分数量" prop="pointAmount">
          <el-input-number
            v-model="distributeForm.pointAmount"
            :min="1"
            :max="wallet.balance"
            placeholder="请输入积分数量"
            style="width: 300px"
          />
          <span class="ml-2 text-gray-500">（当前可用：{{ wallet.balance }}）</span>
        </el-form-item>
        <el-form-item label="描述" prop="description">
          <el-input
            v-model="distributeForm.description"
            placeholder="请输入分配说明（可选）"
            type="textarea"
            :rows="2"
            style="width: 500px"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleDistribute">
            <Icon icon="ep:plus" /> 分配积分
          </el-button>
          <el-button @click="resetForm">
            <Icon icon="ep:refresh" /> 重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 分配记录列表 -->
    <el-card shadow="never">
      <template #header>
        <span class="text-lg font-bold">分配记录</span>
      </template>

      <!-- 搜索表单 -->
      <el-form :model="queryParams" :inline="true" class="mb-4">
        <el-form-item label="用户 ID" prop="userId">
          <el-input
            v-model="queryParams.userId"
            placeholder="请输入用户 ID"
            clearable
            style="width: 200px"
            @keyup.enter="handleQuery"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleQuery">
            <Icon icon="ep:search" /> 搜索
          </el-button>
          <el-button @click="resetQuery">
            <Icon icon="ep:refresh" /> 重置
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 列表 -->
      <el-table v-loading="loading" :data="recordList">
        <el-table-column key="id" label="ID" prop="id" width="80" />
        <el-table-column label="分配方用户 ID" prop="fromUserId" width="120" />
        <el-table-column label="接收方用户 ID" prop="toUserId" width="120" />
        <el-table-column label="积分数量" prop="pointAmount" width="100">
          <template #default="{ row }">
            <span class="text-success">+{{ row.pointAmount }}</span>
          </template>
        </el-table-column>
        <el-table-column label="描述" prop="description" min-width="200" />
        <el-table-column label="分配时间" prop="createTime" width="180" />
      </el-table>

      <!-- 分页 -->
      <pagination
        v-model:total="total"
        v-model:page="queryParams.pageNo"
        v-model:size="queryParams.pageSize"
        @pagination="getRecordList"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import type { FormInstance, FormRules } from 'element-plus'
import {
  getPointWallet,
  distributePoints,
  getPointTransferRecords
} from '@/api/agency/user'
import { messageSuccess, messageError } from '@/utils'
import { useUserStoreWithOut } from '@/store/modules/user'
import type { PointWalletVO, PointTransferRecordVO, DistributePointsParams } from '@/types/agency'

const userStore = useUserStoreWithOut()

const distributeFormRef = ref<FormInstance>()

const loading = ref(false)
const wallet = ref<PointWalletVO>({
  id: 0,
  userId: 0,
  balance: 0,
  frozenBalance: 0,
  totalDistributed: 0,
  totalReceived: 0
})

const distributeForm = ref<DistributePointsParams>({
  userId: 0,
  pointAmount: 1,
  description: ''
})

const distributeFormRules: FormRules = {
  userId: [
    { required: true, message: '请输入用户 ID', trigger: 'blur' }
  ],
  pointAmount: [
    { required: true, message: '请输入积分数量', trigger: 'blur' },
    { type: 'number', min: 1, message: '积分数量必须大于 0', trigger: 'blur' }
  ]
}

const queryParams = ref({
  userId: undefined,
  pageNo: 1,
  pageSize: 10
})

const total = ref(0)
const recordList = ref<PointTransferRecordVO[]>([])

/** 获取钱包信息 */
function getWallet() {
  const userId = userStore.getUser.id
  if (!userId) {
    messageError('未获取到用户信息，请重新登录')
    return
  }
  getPointWallet(userId)
    .then((res) => {
      if (res.code === 0) {
        wallet.value = res.data
      } else {
        messageError(res.msg || '获取钱包信息失败')
      }
    })
    .catch((error) => {
      console.error('获取钱包信息失败:', error)
      messageError('获取钱包信息失败')
    })
}

/** 分配积分 */
function handleDistribute() {
  if (!distributeFormRef.value) return

  distributeFormRef.value.validate((valid) => {
    if (!valid) return

    // 检查积分余额
    if (distributeForm.value.pointAmount > wallet.value.balance) {
      messageError('积分余额不足')
      return
    }

    distributePoints({
      userId: distributeForm.value.userId,
      pointAmount: distributeForm.value.pointAmount,
      description: distributeForm.value.description
    })
      .then((res) => {
        if (res.code === 0) {
          messageSuccess('分配成功')
          resetForm()
          getWallet()
          getRecordList()
        } else {
          messageError(res.msg || '分配积分失败')
        }
      })
      .catch((error) => {
        console.error('分配积分失败:', error)
        messageError('分配积分失败')
      })
  })
}

/** 重置表单 */
function resetForm() {
  distributeForm.value = {
    userId: 0,
    pointAmount: 1,
    description: ''
  }
  distributeFormRef.value?.resetFields()
}

/** 刷新钱包信息 */
function handleRefresh() {
  getWallet()
}

/** 查询记录列表 */
function handleQuery() {
  queryParams.value.pageNo = 1
  getRecordList()
}

/** 重置查询 */
function resetQuery() {
  queryParams.value = {
    userId: undefined,
    pageNo: 1,
    pageSize: 10
  }
  getRecordList()
}

/** 获取记录列表 */
function getRecordList() {
  loading.value = true
  getPointTransferRecords(queryParams.value)
    .then((res) => {
      if (res.code === 0) {
        const data = res.data
        // 后端返回的是数组格式，后续实现分页后会返回 { list, total } 格式
        if (Array.isArray(data)) {
          recordList.value = data
          total.value = data.length
        } else {
          recordList.value = (data as any).list || []
          total.value = (data as any).total || 0
        }
      } else {
        messageError(res.msg || '获取记录列表失败')
      }
    })
    .catch((error) => {
      console.error('获取记录列表失败:', error)
      messageError('获取记录列表失败')
    })
    .finally(() => {
      loading.value = false
    })
}

onMounted(() => {
  getWallet()
  getRecordList()
})
</script>

<style lang="scss" scoped>
.text-primary {
  color: #409eff;
}

.text-success {
  color: #67c23a;
}
</style>

<template>
  <div class="app-container">
    <doc-alert title="代理详情文档" url="https://doc.iocoder.cn/agency/detail/" />

    <!-- 返回按钮 -->
    <el-card shadow="never" class="mb-4">
      <el-button @click="handleBack">
        <Icon icon="ep:arrow-left" /> 返回列表
      </el-button>
    </el-card>

    <!-- 代理基本信息 -->
    <el-card shadow="never" class="mb-4">
      <template #header>
        <span class="text-lg font-bold">代理信息</span>
      </template>
      <el-descriptions :column="3" border>
        <el-descriptions-item label="用户 ID">{{ detail.userId }}</el-descriptions-item>
        <el-descriptions-item label="用户昵称">{{ detail.nickname || `用户${detail.userId}` }}</el-descriptions-item>
        <el-descriptions-item label="代理等级">
          <el-tag v-if="detail.level === 1" type="warning">一级代理</el-tag>
          <el-tag v-else-if="detail.level === 2" type="success">二级代理</el-tag>
          <el-tag v-else>未定级</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="是否代理">
          <el-tag :type="detail.agencyEnabled ? 'success' : 'info'">
            {{ detail.agencyEnabled ? '是' : '否' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="直推人数">{{ detail.directInviteCount }}</el-descriptions-item>
        <el-descriptions-item label="累计获得积分">{{ detail.totalPoints }}</el-descriptions-item>
        <el-descriptions-item label="已分配积分">{{ detail.distributedPoints }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ detail.createTime }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- Tab 切换 -->
    <el-card shadow="never">
      <el-tabs v-model="activeTab">
        <!-- 下级代理列表 -->
        <el-tab-pane label="下级代理" name="children">
          <el-table v-loading="childrenLoading" :data="childrenList">
            <el-table-column key="id" label="ID" prop="id" width="80" />
            <el-table-column label="用户 ID" prop="userId" width="100" />
            <el-table-column label="用户昵称" prop="nickname" min-width="150" />
            <el-table-column label="代理等级" prop="level" width="100">
              <template #default="{ row }">
                <el-tag v-if="row.level === 1" type="warning">一级代理</el-tag>
                <el-tag v-else-if="row.level === 2" type="success">二级代理</el-tag>
                <el-tag v-else>未定级</el-tag>
              </template>
            </el-table-column>
            <el-table-column label="是否代理" prop="agencyEnabled" width="100">
              <template #default="{ row }">
                <el-tag :type="row.agencyEnabled ? 'success' : 'info'">
                  {{ row.agencyEnabled ? '是' : '否' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="直推人数" prop="directInviteCount" width="100" />
            <el-table-column label="累计获得积分" prop="totalPoints" width="120" />
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button type="primary" link @click="handleViewDetail(row)">
                  查看详情
                </el-button>
              </template>
            </el-table-column>
          </el-table>

          <!-- 分页 -->
          <pagination
            v-model:total="childrenTotal"
            v-model:page="childrenQuery.pageNo"
            v-model:size="childrenQuery.pageSize"
            @pagination="getChildrenList"
          />
        </el-tab-pane>

        <!-- 积分流水 -->
        <el-tab-pane label="积分流水" name="transactions">
          <el-table v-loading="transactionLoading" :data="transactionList">
            <el-table-column key="id" label="ID" prop="id" width="80" />
            <el-table-column label="类型" prop="type" width="100">
              <template #default="{ row }">
                <el-tag :type="row.type === 'receive' ? 'success' : 'warning'">
                  {{ row.type === 'receive' ? '收入' : '支出' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column label="积分数量" prop="amount" width="100">
              <template #default="{ row }">
                <span :class="row.amount > 0 ? 'text-success' : 'text-danger'">
                  {{ row.amount > 0 ? '+' : '' }}{{ row.amount }}
                </span>
              </template>
            </el-table-column>
            <el-table-column label="余额" prop="balance" width="100" />
            <el-table-column label="描述" prop="description" min-width="200" />
            <el-table-column label="时间" prop="createTime" width="180" />
          </el-table>

          <!-- 分页 -->
          <pagination
            v-model:total="transactionTotal"
            v-model:page="transactionQuery.pageNo"
            v-model:size="transactionQuery.pageSize"
            @pagination="getTransactionList"
          />
        </el-tab-pane>

        <!-- 分配记录 -->
        <el-tab-pane label="分配记录" name="transfers">
          <el-table v-loading="transferLoading" :data="transferList">
            <el-table-column key="id" label="ID" prop="id" width="80" />
            <el-table-column label="接收方用户 ID" prop="toUserId" width="120" />
            <el-table-column label="积分数量" prop="pointAmount" width="100">
              <template #default="{ row }">
                <span class="text-success">-{{ row.pointAmount }}</span>
              </template>
            </el-table-column>
            <el-table-column label="描述" prop="description" min-width="200" />
            <el-table-column label="分配时间" prop="createTime" width="180" />
          </el-table>

          <!-- 分页 -->
          <pagination
            v-model:total="transferTotal"
            v-model:page="transferQuery.pageNo"
            v-model:size="transferQuery.pageSize"
            @pagination="getTransferList"
          />
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import {
  getAgencyUser,
  getAgencyChildrenList,
  getPointTransactionList,
  getPointTransferRecords
} from '@/api/agency/user'
import { messageError } from '@/utils'
import type { AgencyUserVO, PointTransactionVO, PointTransferRecordVO } from '@/types/agency'

const route = useRoute()
const router = useRouter()

const activeTab = ref('children')
const detail = ref<AgencyUserVO>({
  id: 0,
  userId: 0,
  nickname: '',
  level: 0,
  agencyEnabled: false,
  directInviteCount: 0,
  totalPoints: 0,
  distributedPoints: 0,
  createTime: ''
})

// 下级代理列表
const childrenLoading = ref(false)
const childrenList = ref<AgencyUserVO[]>([])
const childrenTotal = ref(0)
const childrenQuery = ref({
  userId: 0,
  level: undefined,
  pageNo: 1,
  pageSize: 10
})

// 积分流水
const transactionLoading = ref(false)
const transactionList = ref<PointTransactionVO[]>([])
const transactionTotal = ref(0)
const transactionQuery = ref({
  userId: 0,
  pageNo: 1,
  pageSize: 10
})

// 分配记录
const transferLoading = ref(false)
const transferList = ref<PointTransferRecordVO[]>([])
const transferTotal = ref(0)
const transferQuery = ref({
  userId: 0,
  pageNo: 1,
  pageSize: 10
})

/** 获取代理详情 */
function getDetail() {
  const id = Number(route.query.id)
  if (!id) {
    messageError('参数错误')
    handleBack()
    return
  }

  getAgencyUser(id)
    .then((res) => {
      if (res.code === 0) {
        detail.value = res.data
        childrenQuery.value.userId = res.data.userId
        transactionQuery.value.userId = res.data.userId
        transferQuery.value.userId = res.data.userId
      } else {
        messageError(res.msg || '获取代理详情失败')
      }
    })
    .catch((error) => {
      console.error('获取代理详情失败:', error)
      messageError('获取代理详情失败')
    })
}

/** 获取下级代理列表 */
function getChildrenList() {
  childrenLoading.value = true
  getAgencyChildrenList(
    childrenQuery.value.userId,
    childrenQuery.value.level
  )
    .then((res) => {
      if (res.code === 0) {
        const data = res.data
        // 后端返回的是数组格式，后续实现分页后会返回 { list, total } 格式
        if (Array.isArray(data)) {
          childrenList.value = data
          childrenTotal.value = data.length
        } else {
          childrenList.value = (data as any).list || []
          childrenTotal.value = (data as any).total || 0
        }
      } else {
        messageError(res.msg || '获取下级代理列表失败')
      }
    })
    .catch((error) => {
      console.error('获取下级代理列表失败:', error)
      messageError('获取下级代理列表失败')
    })
    .finally(() => {
      childrenLoading.value = false
    })
}

/** 获取积分流水 */
function getTransactionList() {
  transactionLoading.value = true
  getPointTransactionList(transactionQuery.value)
    .then((res) => {
      if (res.code === 0) {
        const data = res.data
        // 后端返回的是数组格式，后续实现分页后会返回 { list, total } 格式
        if (Array.isArray(data)) {
          transactionList.value = data
          transactionTotal.value = data.length
        } else {
          transactionList.value = (data as any).list || []
          transactionTotal.value = (data as any).total || 0
        }
      } else {
        messageError(res.msg || '获取积分流水失败')
      }
    })
    .catch((error) => {
      console.error('获取积分流水失败:', error)
      messageError('获取积分流水失败')
    })
    .finally(() => {
      transactionLoading.value = false
    })
}

/** 获取分配记录 */
function getTransferList() {
  transferLoading.value = true
  getPointTransferRecords(transferQuery.value)
    .then((res) => {
      if (res.code === 0) {
        const data = res.data
        // 后端返回的是数组格式，后续实现分页后会返回 { list, total } 格式
        if (Array.isArray(data)) {
          transferList.value = data
          transferTotal.value = data.length
        } else {
          transferList.value = (data as any).list || []
          transferTotal.value = (data as any).total || 0
        }
      } else {
        messageError(res.msg || '获取分配记录失败')
      }
    })
    .catch((error) => {
      console.error('获取分配记录失败:', error)
      messageError('获取分配记录失败')
    })
    .finally(() => {
      transferLoading.value = false
    })
}

/** 返回列表 */
function handleBack() {
  router.push('/agency/user')
}

/** 查看详情 */
function handleViewDetail(row: AgencyUserVO) {
  router.push({
    path: '/agency/user/detail',
    query: { id: row.id }
  })
}

onMounted(() => {
  getDetail()
})

// 监听 Tab 切换
watch(activeTab, (newTab) => {
  if (newTab === 'children') {
    getChildrenList()
  } else if (newTab === 'transactions') {
    getTransactionList()
  } else if (newTab === 'transfers') {
    getTransferList()
  }
})
</script>

<style lang="scss" scoped>
.text-success {
  color: #67c23a;
}

.text-danger {
  color: #f56c6c;
}
</style>

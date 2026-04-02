<template>
  <div class="app-container">
    <doc-alert title="代理管理文档" url="https://doc.iocoder.cn/agency/" />

    <!-- 搜索表单 -->
    <el-card shadow="never" class="search-container">
      <el-form ref="queryFormRef" :model="queryParams" :inline="true">
        <el-form-item label="用户昵称" prop="nickname">
          <el-input
            v-model="queryParams.nickname"
            placeholder="请输入用户昵称"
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
    </el-card>

    <!-- 列表 -->
    <el-card shadow="never">
      <el-table v-loading="loading" :data="list">
        <el-table-column key="id" label="ID" prop="id" width="80" />
        <el-table-column label="用户信息" min-width="150">
          <template #default="{ row }">
            <span>{{ row.nickname || `用户${row.userId}` }}</span>
          </template>
        </el-table-column>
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
        <el-table-column label="已分配积分" prop="distributedPoints" width="120" />
        <el-table-column label="操作" width="200" fixed="right">
          <template #default="{ row }">
            <el-button
              v-if="row.level !== 1"
              type="primary"
              link
              @click="handleUpgrade(row)"
            >
              升级一级代理
            </el-button>
            <el-button type="primary" link @click="handleDetail(row)">
              查看详情
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <pagination
        v-model:total="total"
        v-model:page="queryParams.pageNo"
        v-model:size="queryParams.pageSize"
        @pagination="getList"
      />
    </el-card>

    <!-- 升级代理弹窗 -->
    <Dialog v-model="dialogVisible" title="升级一级代理" width="400px">
      <el-form ref="upgradeFormRef" :model="upgradeForm" label-width="100px">
        <el-form-item label="代理费" required>
          <span>999 元</span>
        </el-form-item>
        <el-form-item>
          <el-alert
            title="确认升级后，将扣除代理费并开通一级代理权限"
            type="warning"
            :closable="false"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmitUpgrade">确认升级</el-button>
      </template>
    </Dialog>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { getAgencyUserList, upgradeAgencyUser } from '@/api/agency/user'
import { messageSuccess, messageError } from '@/utils'
import type { AgencyUserVO } from '@/types/agency'

const router = useRouter()
const queryFormRef = ref(null)
const upgradeFormRef = ref(null)

const loading = ref(false)
const list = ref<AgencyUserVO[]>([])
const total = ref(0)

const queryParams = ref({
  pageNo: 1,
  pageSize: 10,
  nickname: ''
})

const dialogVisible = ref(false)
const upgradeForm = ref({
  userId: 0,
  payFee: 99900
})

/** 查询列表 */
function handleQuery() {
  loading.value = true
  getAgencyUserList(queryParams.value)
    .then((res) => {
      if (res.code === 0) {
        const data = res.data
        // 后端返回的是数组格式，后续实现分页后会返回 { list, total } 格式
        if (Array.isArray(data)) {
          list.value = data
          total.value = data.length
        } else {
          list.value = (data as any).list || []
          total.value = (data as any).total || 0
        }
      } else {
        messageError(res.msg || '查询失败')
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

/** 重置查询 */
function resetQuery() {
  queryFormRef.value?.resetFields()
  handleQuery()
}

/** 升级代理 */
function handleUpgrade(row: AgencyUserVO) {
  upgradeForm.value.userId = row.userId
  dialogVisible.value = true
}

/** 提交升级 */
function handleSubmitUpgrade() {
  upgradeAgencyUser(upgradeForm.value.userId, upgradeForm.value.payFee)
    .then((res) => {
      if (res.code === 0) {
        messageSuccess('升级成功')
        dialogVisible.value = false
        handleQuery()
      } else {
        messageError(res.msg || '升级失败')
      }
    })
    .catch((error) => {
      console.error('升级代理失败:', error)
      messageError('升级代理失败')
    })
}

/** 查看详情 */
function handleDetail(row: AgencyUserVO) {
  router.push({
    path: '/agency/user/detail',
    query: { id: row.id }
  })
}

onMounted(() => {
  handleQuery()
})
</script>

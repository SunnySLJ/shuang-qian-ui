/**
 * 代理用户管理 API
 * @module api/agency/user
 */
import request from '@/config/axios'

/**
 * 代理用户列表 - 管理后台
 * @param params 查询参数
 */
export async function getAgencyUserList(params?: {
  pageNo?: number
  pageSize?: number
  nickname?: string
}) {
  return request.get({
    url: '/admin-api/agency/user/list',
    params
  })
}

/**
 * 代理用户详情 - 管理后台
 * @param id 主键 ID
 */
export async function getAgencyUser(id: number) {
  return request.get({
    url: '/admin-api/agency/user/get',
    params: { id }
  })
}

/**
 * 升级用户为一级代理 - 管理后台
 * @param userId 用户 ID
 * @param payFee 代理费（分）
 */
export async function upgradeAgencyUser(userId: number, payFee: number) {
  return request.post({
    url: '/admin-api/agency/user/upgrade',
    params: { userId, payFee }
  })
}

/**
 * 代理配置列表 - 管理后台
 */
export async function getAgencyConfigList() {
  return request.get({
    url: '/admin-api/agency/config/list'
  })
}

/**
 * 保存代理配置 - 管理后台
 * @param data 配置数据
 */
export async function saveAgencyConfig(data: any) {
  return request.post({
    url: '/admin-api/agency/config/save',
    data
  })
}

/**
 * 获取下级代理列表 - 管理后台
 * @param userId 用户 ID
 * @param level 代理等级（可选）
 */
export async function getAgencyChildrenList(userId: number, level?: number) {
  return request.get({
    url: '/admin-api/agency/user/children',
    params: { userId, level }
  })
}

/**
 * 分配积分给用户 - 管理后台
 * @param userId 用户 ID
 * @param pointAmount 积分数量
 * @param description 描述
 */
export async function distributePoints(userId: number, pointAmount: number, description?: string) {
  return request.post({
    url: '/admin-api/agency/point/transfer',
    data: { userId, pointAmount, description }
  })
}

/**
 * 获取积分分配记录列表 - 管理后台
 * @param params 查询参数
 */
export async function getPointTransferRecords(params?: {
  userId?: number
  pageNo: number
  pageSize: number
}) {
  return request.get({
    url: '/admin-api/agency/point/records',
    params
  })
}

/**
 * 获取积分钱包详情 - 管理后台
 * @param userId 用户 ID
 */
export async function getPointWallet(userId: number) {
  return request.get({
    url: '/admin-api/agency/point/wallet',
    params: { userId }
  })
}

/**
 * 获取积分流水列表 - 管理后台
 * @param params 查询参数
 */
export async function getPointTransactionList(params: {
  userId: number
  pageNo: number
  pageSize: number
}) {
  return request.get({
    url: '/admin-api/agency/point/transactions',
    params
  })
}

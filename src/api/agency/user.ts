/**
 * 代理用户管理 API
 * @module api/agency/user
 */
import request from '@/config/axios'
import type {
  AgencyUserVO,
  AgencyConfigVO,
  PointWalletVO,
  PointTransferRecordVO,
  PointTransactionVO,
  AgencyUserListParams,
  DistributePointsParams,
  PointTransactionListParams,
  PointTransferRecordListParams
} from '@/types/agency'
import type { CommonResult } from '@/config/axios'

/**
 * 代理用户列表 - 管理后台
 * @param params 查询参数
 */
export async function getAgencyUserList(
  params?: AgencyUserListParams
): Promise<CommonResult<AgencyUserVO[]>> {
  return request.get({
    url: '/admin-api/agency/user/list',
    params
  })
}

/**
 * 代理用户详情 - 管理后台
 * @param id 主键 ID
 */
export async function getAgencyUser(id: number): Promise<CommonResult<AgencyUserVO>> {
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
export async function upgradeAgencyUser(
  userId: number,
  payFee: number
): Promise<CommonResult<void>> {
  return request.post({
    url: '/admin-api/agency/user/upgrade',
    params: { userId, payFee }
  })
}

/**
 * 代理配置列表 - 管理后台
 */
export async function getAgencyConfigList(): Promise<CommonResult<AgencyConfigVO[]>> {
  return request.get({
    url: '/admin-api/agency/config/list'
  })
}

/**
 * 保存代理配置 - 管理后台
 * @param data 配置数据
 */
export async function saveAgencyConfig(data: AgencyConfigVO): Promise<CommonResult<void>> {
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
export async function getAgencyChildrenList(
  userId: number,
  level?: number
): Promise<CommonResult<AgencyUserVO[]>> {
  return request.get({
    url: '/admin-api/agency/user/children',
    params: { userId, level }
  })
}

/**
 * 分配积分给用户 - 管理后台
 * @param data 分配参数
 */
export async function distributePoints(data: DistributePointsParams): Promise<CommonResult<void>> {
  return request.post({
    url: '/admin-api/agency/point/transfer',
    data
  })
}

/**
 * 获取积分分配记录列表 - 管理后台
 * @param params 查询参数
 */
export async function getPointTransferRecords(
  params?: PointTransferRecordListParams
): Promise<CommonResult<PointTransferRecordVO[]>> {
  return request.get({
    url: '/admin-api/agency/point/records',
    params
  })
}

/**
 * 获取积分钱包详情 - 管理后台
 * @param userId 用户 ID
 */
export async function getPointWallet(userId: number): Promise<CommonResult<PointWalletVO>> {
  return request.get({
    url: '/admin-api/agency/point/wallet',
    params: { userId }
  })
}

/**
 * 获取积分流水列表 - 管理后台
 * @param params 查询参数
 */
export async function getPointTransactionList(
  params: PointTransactionListParams
): Promise<CommonResult<PointTransactionVO[]>> {
  return request.get({
    url: '/admin-api/agency/point/transactions',
    params
  })
}

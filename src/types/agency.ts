/**
 * 代理管理模块类型定义
 * @module types/agency
 */

/**
 * 代理用户信息
 */
export interface AgencyUserVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 用户昵称 */
  nickname?: string
  /** 代理等级：1-一级代理，2-二级代理，0-未定级 */
  level: number
  /** 是否代理：true-是，false-否 */
  agencyEnabled: boolean
  /** 直推人数 */
  directInviteCount: number
  /** 累计获得积分 */
  totalPoints: number
  /** 已分配积分 */
  distributedPoints: number
  /** 创建时间 */
  createTime?: string
}

/**
 * 代理配置信息
 */
export interface AgencyConfigVO {
  /** 主键 ID */
  id?: number
  /** 配置项 */
  configKey: string
  /** 配置值 */
  configValue: string
  /** 描述 */
  description?: string
  /** 创建时间 */
  createTime?: string
  /** 更新时间 */
  updateTime?: string
}

/**
 * 积分钱包信息
 */
export interface PointWalletVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 可用积分 */
  balance: number
  /** 冻结积分 */
  frozenBalance: number
  /** 累计分配积分 */
  totalDistributed: number
  /** 累计获得积分 */
  totalReceived: number
}

/**
 * 积分分配记录
 */
export interface PointTransferRecordVO {
  /** 主键 ID */
  id: number
  /** 分配方用户 ID */
  fromUserId: number
  /** 接收方用户 ID */
  toUserId: number
  /** 积分数量 */
  pointAmount: number
  /** 描述 */
  description?: string
  /** 创建时间 */
  createTime?: string
}

/**
 * 积分流水记录
 */
export interface PointTransactionVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 类型：receive-收入，pay-支出 */
  type: 'receive' | 'pay'
  /** 积分数量 */
  amount: number
  /** 余额 */
  balance: number
  /** 描述 */
  description?: string
  /** 创建时间 */
  createTime?: string
}

/**
 * 代理用户列表查询参数
 */
export interface AgencyUserListParams {
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
  /** 用户昵称 */
  nickname?: string
}

/**
 * 积分分配参数
 */
export interface DistributePointsParams {
  /** 用户 ID */
  userId: number
  /** 积分数量 */
  pointAmount: number
  /** 描述 */
  description?: string
}

/**
 * 积分流水查询参数
 */
export interface PointTransactionListParams {
  /** 用户 ID */
  userId: number
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
}

/**
 * 积分分配记录查询参数
 */
export interface PointTransferRecordListParams {
  /** 用户 ID */
  userId?: number
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
}

/**
 * 会员管理模块类型定义
 * @module types/member
 */

/**
 * 会员用户信息
 */
export interface MemberUserVO {
  /** 主键 ID */
  id: number
  /** 头像地址 */
  avatar: string
  /** 生日 */
  birthday?: number
  /** 创建时间 */
  createTime?: number
  /** 最后登录时间 */
  loginDate?: number
  /** 最后登录 IP */
  loginIp: string
  /** 备注 */
  mark: string
  /** 手机号 */
  mobile: string
  /** 姓名 */
  name?: string
  /** 用户昵称 */
  nickname?: string
  /** 注册 IP */
  registerIp: string
  /** 性别 */
  sex: number
  /** 用户状态 */
  status: number
  /** 区域 ID */
  areaId?: number
  /** 区域名称 */
  areaName?: string
  /** 会员等级名称 */
  levelName?: string | null
  /** 积分 */
  point?: number | null
  /** 总积分 */
  totalPoint?: number | null
  /** 经验值 */
  experience?: number | null
  /** 分组名称 */
  groupName?: string
  /** 标签名称列表 */
  tagNames?: string[]
}

/**
 * 会员等级信息
 */
export interface MemberLevelVO {
  /** 主键 ID */
  id: number
  /** 等级名称 */
  name: string
  /** 所需经验值 */
  experience: number
  /** 等级值 */
  value: number
  /** 折扣百分比 */
  discountPercent: number
  /** 图标 */
  icon: string
  /** 背景图 */
  bgUrl: string
  /** 状态 */
  status: number
}

/**
 * 会员分组信息
 */
export interface MemberGroupVO {
  /** 主键 ID */
  id: number
  /** 分组名称 */
  name: string
  /** 备注 */
  remark: string
  /** 状态 */
  status: number
}

/**
 * 会员标签信息
 */
export interface MemberTagVO {
  /** 主键 ID */
  id: number
  /** 标签名称 */
  name: string
}

/**
 * 会员签到配置信息
 */
export interface MemberSignInConfigVO {
  /** 主键 ID */
  id: number
  /** 签到天数 */
  day: number
  /** 奖励积分 */
  point: number
  /** 奖励经验 */
  experience: number
  /** 状态 */
  status: number
}

/**
 * 会员签到记录
 */
export interface MemberSignInRecordVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 签到时间 */
  signInTime: number
  /** 获得积分 */
  point: number
  /** 获得经验 */
  experience: number
}

/**
 * 会员积分记录
 */
export interface MemberPointRecordVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 类型：add-增加，sub-减少 */
  type: 'add' | 'sub'
  /** 积分数量 */
  point: number
  /** 描述 */
  description: string
  /** 创建时间 */
  createTime?: number
}

/**
 * 会员经验记录
 */
export interface MemberExperienceRecordVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 经验值 */
  experience: number
  /** 描述 */
  description: string
  /** 创建时间 */
  createTime?: number
}

/**
 * 会员收货地址
 */
export interface MemberAddressVO {
  /** 主键 ID */
  id: number
  /** 用户 ID */
  userId: number
  /** 收件人姓名 */
  name: string
  /** 收件人手机号 */
  mobile: string
  /** 省份 */
  province: string
  /** 城市 */
  city: string
  /** 区域 */
  district: string
  /** 详细地址 */
  detailAddress: string
  /** 是否默认地址 */
  defaultStatus: boolean
}

/**
 * 会员用户列表查询参数
 */
export interface MemberUserPageParams {
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
  /** 用户昵称 */
  nickname?: string
  /** 手机号 */
  mobile?: string
  /** 登录时间范围 */
  loginDate?: string[]
  /** 注册时间范围 */
  createTime?: string[]
  /** 标签 ID 列表 */
  tagIds?: number[]
  /** 等级 ID */
  levelId?: number
  /** 分组 ID */
  groupId?: number
}

/**
 * 修改会员等级参数
 */
export interface UpdateMemberLevelParams {
  /** 用户 ID */
  userId: number
  /** 等级 ID */
  levelId: number
}

/**
 * 修改会员积分参数
 */
export interface UpdateMemberPointParams {
  /** 用户 ID */
  userId: number
  /** 积分数量 */
  point: number
  /** 类型：add-增加，sub-减少 */
  type: 'add' | 'sub'
  /** 描述 */
  description?: string
}

/**
 * 修改会员余额参数
 */
export interface UpdateMemberBalanceParams {
  /** 用户 ID */
  userId: number
  /** 余额数量 */
  balance: number
  /** 类型：add-增加，sub-减少 */
  type: 'add' | 'sub'
  /** 描述 */
  description?: string
}

import request from '@/config/axios'
import type {
  MemberUserVO,
  UpdateMemberLevelParams,
  UpdateMemberPointParams,
  UpdateMemberBalanceParams,
  MemberUserPageParams
} from '@/types/member'
import type { CommonResult } from '@/config/axios'

export interface UserVO {
  id: number
  avatar: string | undefined
  birthday: number | undefined
  createTime: number | undefined
  loginDate: number | undefined
  loginIp: string
  mark: string
  mobile: string
  name: string | undefined
  nickname: string | undefined
  registerIp: string
  sex: number
  status: number
  areaId: number | undefined
  areaName: string | undefined
  levelName: string | null
  point: number | undefined | null
  totalPoint: number | undefined | null
  experience: number | null | undefined
}

// 查询会员用户列表
export const getUserPage = async (
  params: MemberUserPageParams
): Promise<CommonResult<{ list: MemberUserVO[]; total: number }>> => {
  return await request.get({ url: `/member/user/page`, params })
}

// 查询会员用户详情
export const getUser = async (id: number): Promise<CommonResult<MemberUserVO>> => {
  return await request.get({ url: `/member/user/get`, params: { id } })
}

// 修改会员用户
export const updateUser = async (data: MemberUserVO): Promise<CommonResult<void>> => {
  return await request.put({ url: `/member/user/update`, data })
}

// 修改会员用户等级
export const updateUserLevel = async (
  data: UpdateMemberLevelParams
): Promise<CommonResult<void>> => {
  return await request.put({ url: `/member/user/update-level`, data })
}

// 修改会员用户积分
export const updateUserPoint = async (
  data: UpdateMemberPointParams
): Promise<CommonResult<void>> => {
  return await request.put({ url: `/member/user/update-point`, data })
}

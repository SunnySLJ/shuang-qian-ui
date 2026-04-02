import request from '@/config/axios'
import type { MemberGroupVO } from '@/types/member'
import type { CommonResult } from '@/config/axios'

export interface GroupVO {
  id: number
  name: string
  remark: string
  status: number
}

// 查询用户分组列表
export const getGroupPage = async (
  params: any
): Promise<CommonResult<{ list: MemberGroupVO[]; total: number }>> => {
  return await request.get({ url: `/member/group/page`, params })
}

// 查询用户分组详情
export const getGroup = async (id: number): Promise<CommonResult<MemberGroupVO>> => {
  return await request.get({ url: `/member/group/get`, params: { id } })
}

// 新增用户分组
export const createGroup = async (data: MemberGroupVO): Promise<CommonResult<void>> => {
  return await request.post({ url: `/member/group/create`, data })
}

// 查询用户分组 - 精简信息列表
export const getSimpleGroupList = async (): Promise<CommonResult<MemberGroupVO[]>> => {
  return await request.get({ url: `/member/group/list-all-simple` })
}

// 修改用户分组
export const updateGroup = async (data: MemberGroupVO): Promise<CommonResult<void>> => {
  return await request.put({ url: `/member/group/update`, data })
}

// 删除用户分组
export const deleteGroup = async (id: number): Promise<CommonResult<void>> => {
  return await request.delete({ url: `/member/group/delete`, params: { id } })
}

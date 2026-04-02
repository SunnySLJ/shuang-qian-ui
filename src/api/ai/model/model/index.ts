import request from '@/config/axios'
import type { AiModelVO, AiModelPageParams } from '@/types/ai'
import type { CommonResult } from '@/config/axios'

// AI 模型 VO
export interface ModelVO {
  id: number // 编号
  keyId: number // API 秘钥编号
  name: string // 模型名字
  model: string // 模型标识
  platform: string // 模型平台
  type: number // 模型类型
  sort: number // 排序
  status: number // 状态
  temperature?: number // 温度参数
  maxTokens?: number // 单条回复的最大 Token 数量
  maxContexts?: number // 上下文的最大 Message 数量
}

// AI 模型 API
export const ModelApi = {
  // 查询模型分页
  getModelPage: async (
    params: AiModelPageParams
  ): Promise<CommonResult<{ list: AiModelVO[]; total: number }>> => {
    return await request.get({ url: `/ai/model/page`, params })
  },

  // 获得模型列表
  getModelSimpleList: async (type?: number): Promise<CommonResult<AiModelVO[]>> => {
    return await request.get({
      url: `/ai/model/simple-list`,
      params: { type }
    })
  },

  // 查询模型详情
  getModel: async (id: number): Promise<CommonResult<AiModelVO>> => {
    return await request.get({ url: `/ai/model/get`, params: { id } })
  },

  // 新增模型
  createModel: async (data: AiModelVO): Promise<CommonResult<void>> => {
    return await request.post({ url: `/ai/model/create`, data })
  },

  // 修改模型
  updateModel: async (data: AiModelVO): Promise<CommonResult<void>> => {
    return await request.put({ url: `/ai/model/update`, data })
  },

  // 删除模型
  deleteModel: async (id: number): Promise<CommonResult<void>> => {
    return await request.delete({ url: `/ai/model/delete`, params: { id } })
  }
}

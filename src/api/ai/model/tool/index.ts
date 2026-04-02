import request from '@/config/axios'
import type { AiToolVO } from '@/types/ai'
import type { CommonResult } from '@/config/axios'

// AI 工具 VO
export interface ToolVO {
  id: number // 工具编号
  name: string // 工具名称
  description: string // 工具描述
  status: number // 状态
}

// AI 工具 API
export const ToolApi = {
  // 查询工具分页
  getToolPage: async (params: any): Promise<CommonResult<{ list: AiToolVO[]; total: number }>> => {
    return await request.get({ url: `/ai/tool/page`, params })
  },

  // 查询工具详情
  getTool: async (id: number): Promise<CommonResult<AiToolVO>> => {
    return await request.get({ url: `/ai/tool/get`, params: { id } })
  },

  // 新增工具
  createTool: async (data: ToolVO): Promise<CommonResult<void>> => {
    return await request.post({ url: `/ai/tool/create`, data })
  },

  // 修改工具
  updateTool: async (data: ToolVO): Promise<CommonResult<void>> => {
    return await request.put({ url: `/ai/tool/update`, data })
  },

  // 删除工具
  deleteTool: async (id: number): Promise<CommonResult<void>> => {
    return await request.delete({ url: `/ai/tool/delete`, params: { id } })
  },

  // 获取工具简单列表
  getToolSimpleList: async (): Promise<CommonResult<AiToolVO[]>> => {
    return await request.get({ url: `/ai/tool/simple-list` })
  }
}

/**
 * AI 管理模块类型定义
 * @module types/ai
 */

/**
 * AI 模型信息
 */
export interface AiModelVO {
  /** 主键 ID */
  id: number
  /** API 密钥 ID */
  keyId: number
  /** 模型名字 */
  name: string
  /** 模型标识 */
  model: string
  /** 模型平台 */
  platform: string
  /** 模型类型 */
  type: number
  /** 排序 */
  sort: number
  /** 状态 */
  status: number
  /** 温度参数 */
  temperature?: number
  /** 单条回复的最大 Token 数量 */
  maxTokens?: number
  /** 上下文的最大 Message 数量 */
  maxContexts?: number
}

/**
 * AI API 密钥信息
 */
export interface AiApiKeyVO {
  /** 主键 ID */
  id: number
  /** 名称 */
  name: string
  /** 密钥 */
  apiKey: string
  /** 平台 */
  platform: string
  /** 自定义 API 地址 */
  url: string
  /** 状态 */
  status: number
}

/**
 * AI 聊天角色信息
 */
export interface AiChatRoleVO {
  /** 主键 ID */
  id: number
  /** 角色名字 */
  name: string
  /** 角色标识 */
  code: string
  /** 角色描述 */
  description: string
  /** 角色头像 */
  avatar: string
  /** 角色背景 */
  background: string
  /** 系统提示词 */
  systemPrompt: string
  /** 模型 ID */
  modelId: number
  /** 排序 */
  sort: number
  /** 状态 */
  status: number
}

/**
 * AI 工具信息
 */
export interface AiToolVO {
  /** 主键 ID */
  id: number
  /** 工具名字 */
  name: string
  /** 工具标识 */
  code: string
  /** 工具描述 */
  description: string
  /** 工具参数 */
  parameters: any
  /** 工具配置 */
  config: any
  /** 状态 */
  status: number
}

/**
 * AI 知识库信息
 */
export interface AiKnowledgeVO {
  /** 主键 ID */
  id: number
  /** 知识库名字 */
  name: string
  /** 知识库描述 */
  description: string
  /** 知识库类型 */
  type: number
  /** 状态 */
  status: number
}

/**
 * AI 知识库文档信息
 */
export interface AiKnowledgeDocumentVO {
  /** 主键 ID */
  id: number
  /** 知识库 ID */
  knowledgeId: number
  /** 文档名字 */
  name: string
  /** 文档类型 */
  type: number
  /** 文档 URL */
  url: string
  /** 处理状态 */
  status: number
  /** 分段数量 */
  segmentCount: number
}

/**
 * AI 知识库分段信息
 */
export interface AiKnowledgeSegmentVO {
  /** 主键 ID */
  id: number
  /** 文档 ID */
  documentId: number
  /** 分段内容 */
  content: string
  /** 排序 */
  sort: number
  /** 状态 */
  status: number
}

/**
 * AI 对话信息
 */
export interface AiConversationVO {
  /** 主键 ID */
  id: number
  /** 角色 ID */
  roleId: number
  /** 对话标题 */
  title: string
  /** 创建时间 */
  createTime?: number
}

/**
 * AI 消息信息
 */
export interface AiMessageVO {
  /** 主键 ID */
  id: number
  /** 对话 ID */
  conversationId: number
  /** 角色类型: user-用户，assistant-助手 */
  role: 'user' | 'assistant'
  /** 消息内容 */
  content: string
  /** 创建时间 */
  createTime?: number
}

/**
 * AI 思维导图信息
 */
export interface AiMindmapVO {
  /** 主键 ID */
  id: number
  /** 思维导图名字 */
  name: string
  /** 思维导图内容 */
  content: string
  /** 创建时间 */
  createTime?: number
}

/**
 * AI 音乐信息
 */
export interface AiMusicVO {
  /** 主键 ID */
  id: number
  /** 音乐名字 */
  name: string
  /** 音乐 URL */
  url: string
  /** 歌词 */
  lyrics: string
  /** 风格 */
  style: string
  /** 时长 */
  duration: number
  /** 创建时间 */
  createTime?: number
}

/**
 * AI 工作流信息
 */
export interface AiWorkflowVO {
  /** 主键 ID */
  id: number
  /** 工作流名字 */
  name: string
  /** 工作流标识 */
  code: string
  /** 工作流配置 */
  config: any
  /** 状态 */
  status: number
}

/**
 * AI 模型列表查询参数
 */
export interface AiModelPageParams {
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
  /** 模型名字 */
  name?: string
  /** 模型标识 */
  model?: string
  /** 模型平台 */
  platform?: string
}

/**
 * AI API 密钥列表查询参数
 */
export interface AiApiKeyPageParams {
  /** 页码 */
  pageNo?: number
  /** 页数 */
  pageSize?: number
  /** 名称 */
  name?: string
  /** 平台 */
  platform?: string
}

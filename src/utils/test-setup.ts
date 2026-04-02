/**
 * Vitest 测试setup 文件
 * 用于配置全局的测试环境
 */
import { config } from '@vue/test-utils'
import { createPinia } from 'pinia'
import { createRouter, createWebHistory } from 'vue-router'
import { vi } from 'vitest'

// 全局 Mock messageSuccess 等工具函数
vi.mock('@/utils', () => ({
  messageSuccess: vi.fn(),
  messageError: vi.fn(),
  messageWarning: vi.fn()
}))

// 全局 Mock request
vi.mock('@/utils/request', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

// 配置 Vue 全局插件
const pinia = createPinia()
const router = createRouter({
  history: createWebHistory(),
  routes: []
})

config.global.plugins = [pinia, router]

// 全局组件注册（后续可根据需要添加）
config.global.components = {}

// 全局 mocks
global.ResizeObserver = vi.fn().mockImplementation(() => ({
  observe: vi.fn(),
  unobserve: vi.fn(),
  disconnect: vi.fn()
}))

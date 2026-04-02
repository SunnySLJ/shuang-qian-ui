/**
 * 测试工具函数
 */
import { flushPromises, mount, VueWrapper, DOMWrapper } from '@vue/test-utils'
import type { DefineComponent } from 'vue'

/**
 * 等待所有 Promise 解决
 */
export async function waitPromise() {
  return flushPromises()
}

/**
 * 模拟点击事件
 */
export function mockClick(element: DOMWrapper<Element>) {
  return element.trigger('click')
}

/**
 * 模拟输入事件
 */
export function mockInput(
  element: DOMWrapper<HTMLInputElement>,
  value: string
) {
  return element.setValue(value)
}

/**
 * 模拟表单提交
 */
export function mockSubmit(wrapper: VueWrapper, formRef: string) {
  return wrapper.vm.$refs[formRef]?.validate?.()
}

/**
 * 通用的组件挂载辅助函数
 */
export function mountComponent(
  component: DefineComponent,
  options?: {
    props?: Record<string, unknown>
    attrs?: Record<string, unknown>
    slots?: Record<string, string>
    global?: {
      components?: Record<string, DefineComponent>
      plugins?: any[]
      mocks?: Record<string, unknown>
      stubs?: Record<string, boolean | 'shallow'>
    }
  }
) {
  return mount(component, {
    props: options?.props,
    attrs: options?.attrs,
    slots: options?.slots,
    global: {
      ...options?.global
    }
  })
}

/**
 * 创建 mock 的 API 响应
 */
export function createMockResponse<T>(data: T, success = true) {
  return {
    success,
    data,
    error: success ? null : 'Mock error'
  }
}

/**
 * 创建 mock 的分页响应
 */
export function createMockPageResponse<T>(items: T[], total: number) {
  return {
    list: items,
    total
  }
}

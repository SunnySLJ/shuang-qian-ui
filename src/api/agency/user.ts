/**
 * 代理用户管理 API
 * @module api/agency/user
 */
import request from '@/utils/request'

/**
 * 获取代理用户列表
 * @param params 查询参数
 */
export function getAgencyUserList(params?: any) {
  return request({
    url: '/admin-api/agency/user/list',
    method: 'get',
    params
  })
}

/**
 * 获取代理用户详情
 * @param id 主键 ID
 */
export function getAgencyUser(id: number) {
  return request({
    url: '/admin-api/agency/user/get',
    method: 'get',
    params: { id }
  })
}

/**
 * 升级用户为一级代理
 * @param userId 用户 ID
 * @param payFee 代理费（分）
 */
export function upgradeAgencyUser(userId: number, payFee: number) {
  return request({
    url: '/admin-api/agency/user/upgrade',
    method: 'post',
    data: { userId, payFee }
  })
}

/**
 * 获取代理配置列表
 */
export function getAgencyConfigList() {
  return request({
    url: '/admin-api/agency/config/list',
    method: 'get'
  })
}

/**
 * 保存代理配置
 * @param data 配置数据
 */
export function saveAgencyConfig(data: any) {
  return request({
    url: '/admin-api/agency/config/save',
    method: 'post',
    data
  })
}

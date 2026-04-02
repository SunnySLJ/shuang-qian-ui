/**
 * 代理用户管理 API 测试
 * @module api/agency/user.test.ts
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock request 模块 - 必须在导入之前 mock
vi.mock('@/config/axios', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  }
}))

import request from '@/config/axios'
import {
  getAgencyUserList,
  getAgencyUser,
  upgradeAgencyUser,
  getAgencyConfigList,
  saveAgencyConfig,
  getAgencyChildrenList,
  distributePoints,
  getPointTransferRecords,
  getPointWallet,
  getPointTransactionList
} from '@/api/agency/user'

describe('api/agency/user', () => {
  const mockRequest = request as any

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getAgencyUserList', () => {
    it('应该正确调用 GET /admin-api/agency/user/list 接口', async () => {
      const mockParams = {
        pageNo: 1,
        pageSize: 10,
        nickname: 'test'
      }
      const mockResponse = {
        code: 0,
        msg: 'success',
        data: [
          { id: 1, userId: 1001, nickname: '测试用户', level: 1, agencyEnabled: true },
          { id: 2, userId: 1002, nickname: '用户 2', level: 2, agencyEnabled: true }
        ]
      }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getAgencyUserList(mockParams)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/user/list',
        params: mockParams
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getAgencyUser', () => {
    it('应该正确调用 GET /admin-api/agency/user/get 接口', async () => {
      const mockId = 1
      const mockResponse = {
        code: 0,
        msg: 'success',
        data: {
          id: 1,
          userId: 1001,
          nickname: '测试用户',
          level: 1,
          agencyEnabled: true,
          directInviteCount: 50,
          totalPoints: 1000,
          distributedPoints: 500
        }
      }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getAgencyUser(mockId)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/user/get',
        params: { id: mockId }
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('upgradeAgencyUser', () => {
    it('应该正确调用 POST /admin-api/agency/user/upgrade 接口', async () => {
      const mockUserId = 1001
      const mockPayFee = 99900 // 999 元
      const mockResponse = { code: 0, msg: 'success' }
      mockRequest.post.mockResolvedValue(mockResponse)

      const result = await upgradeAgencyUser(mockUserId, mockPayFee)

      expect(mockRequest.post).toHaveBeenCalledWith({
        url: '/admin-api/agency/user/upgrade',
        params: { userId: mockUserId, payFee: mockPayFee }
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getAgencyConfigList', () => {
    it('应该正确调用 GET /admin-api/agency/config/list 接口', async () => {
      const mockResponse = {
        code: 0,
        msg: 'success',
        data: [
          {
            configKey: 'agency.level1.fee',
            configValue: '99900',
            description: '一级代理费（分）'
          }
        ]
      }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getAgencyConfigList()

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/config/list'
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('saveAgencyConfig', () => {
    it('应该正确调用 POST /admin-api/agency/config/save 接口', async () => {
      const mockData = {
        configKey: 'agency.level1.fee',
        configValue: '99900',
        description: '一级代理费（分）'
      }
      const mockResponse = { code: 0, msg: 'success' }
      mockRequest.post.mockResolvedValue(mockResponse)

      const result = await saveAgencyConfig(mockData)

      expect(mockRequest.post).toHaveBeenCalledWith({
        url: '/admin-api/agency/config/save',
        data: mockData
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getAgencyChildrenList', () => {
    it('应该正确调用 GET /admin-api/agency/user/children 接口', async () => {
      const mockUserId = 1001
      const mockResponse = { code: 0, data: [] }
      mockRequest.get.mockResolvedValue(mockResponse)

      await getAgencyChildrenList(mockUserId)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/user/children',
        params: { userId: mockUserId, level: undefined }
      })
    })
  })

  describe('distributePoints', () => {
    it('应该正确调用 POST /admin-api/agency/point/transfer 接口', async () => {
      const mockUserId = 2001
      const mockPointAmount = 100
      const mockDescription = '奖励积分'
      const mockResponse = { code: 0, msg: 'success' }
      mockRequest.post.mockResolvedValue(mockResponse)

      const result = await distributePoints({
        userId: mockUserId,
        pointAmount: mockPointAmount,
        description: mockDescription
      })

      expect(mockRequest.post).toHaveBeenCalledWith({
        url: '/admin-api/agency/point/transfer',
        data: {
          userId: mockUserId,
          pointAmount: mockPointAmount,
          description: mockDescription
        }
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getPointTransferRecords', () => {
    it('应该正确调用 GET /admin-api/agency/point/records 接口', async () => {
      const mockParams = { pageNo: 1, pageSize: 10 }
      const mockResponse = { code: 0, data: [] }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getPointTransferRecords(mockParams)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/point/records',
        params: mockParams
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getPointWallet', () => {
    it('应该正确调用 GET /admin-api/agency/point/wallet 接口', async () => {
      const mockUserId = 1001
      const mockResponse = {
        code: 0,
        msg: 'success',
        data: { balance: 500, frozenBalance: 0 }
      }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getPointWallet(mockUserId)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/point/wallet',
        params: { userId: mockUserId }
      })
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getPointTransactionList', () => {
    it('应该正确调用 GET /admin-api/agency/point/transactions 接口', async () => {
      const mockParams = { userId: 1001, pageNo: 1, pageSize: 10 }
      const mockResponse = { code: 0, data: [] }
      mockRequest.get.mockResolvedValue(mockResponse)

      const result = await getPointTransactionList(mockParams)

      expect(mockRequest.get).toHaveBeenCalledWith({
        url: '/admin-api/agency/point/transactions',
        params: mockParams
      })
      expect(result).toEqual(mockResponse)
    })
  })
})

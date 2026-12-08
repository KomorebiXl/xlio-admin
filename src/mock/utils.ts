import { HttpResponse } from 'msw'
import { ResultCode } from '@/utils/request/types'

/** 拼上接口前缀，和 axios 的 baseURL 保持一致 */
export const apiUrl = (path: string) => `${import.meta.env.VITE_API_BASE_URL}${path}`

/** 成功响应 */
export const ok = <T>(data: T, message = 'success') =>
  HttpResponse.json({ code: ResultCode.SUCCESS, data, message })

/** 业务失败响应（HTTP 状态仍是 200，靠 code 区分） */
export const fail = (message: string, code = 500) =>
  HttpResponse.json({ code, data: null, message })

/** 未登录 / token 失效 */
export const unauthorized = () => fail('登录已过期，请重新登录', ResultCode.UNAUTHORIZED)

/** 从请求头读取 token，兼容带不带 Bearer 前缀 */
export const getToken = (request: Request) =>
  request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '') ?? ''

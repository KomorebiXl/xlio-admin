/** 后端统一响应结构 */
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

/** 业务状态码 */
export const ResultCode = {
  SUCCESS: 200,
  UNAUTHORIZED: 401,
} as const

/** 业务错误：HTTP 正常，但 code 不是成功 */
export class BizError extends Error {
  code: number

  constructor(message: string, code: number) {
    super(message)
    this.name = 'BizError'
    this.code = code
  }
}

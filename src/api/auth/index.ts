import { request } from '@/utils/request'
import type { LoginParams, LoginResult } from './types'

export type * from './types'

/** 登录 */
export const login = (data: LoginParams) =>
  request<LoginResult>({ url: '/auth/login', method: 'post', data })

/** 退出登录 */
export const logout = () => request<null>({ url: '/auth/logout', method: 'post' })

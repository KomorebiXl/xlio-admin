import { request } from '@/utils/request'
import type { UserInfo } from './types'

export type * from './types'

/** 获取当前登录用户信息 */
export const getUserInfo = () => request<UserInfo>({ url: '/user/info', method: 'get' })

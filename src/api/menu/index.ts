import { request } from '@/utils/request'
import type { MenuItem } from './types'

export type * from './types'

/** 获取当前用户的菜单树 */
export const getMenuList = () => request<MenuItem[]>({ url: '/menu/list', method: 'get' })

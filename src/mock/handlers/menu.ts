import { http } from 'msw'
import { menuList } from '../data/menu'
import { findAccountByToken } from '../data/user'
import { apiUrl, getToken, ok, unauthorized } from '../utils'

export const menuHandlers = [
  // 目前只有 admin 一个账号，直接返回全部菜单；以后加角色再按 roles 过滤
  http.get(apiUrl('/menu/list'), ({ request }) => {
    if (!findAccountByToken(getToken(request))) return unauthorized()
    return ok(menuList)
  }),
]

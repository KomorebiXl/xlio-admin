import { http } from 'msw'
import type { LoginParams } from '@/api/auth/types'
import { accounts } from '../data/user'
import { apiUrl, fail, ok } from '../utils'

export const authHandlers = [
  http.post<never, LoginParams>(apiUrl('/auth/login'), async ({ request }) => {
    const { username, password } = await request.json()
    const account = accounts.find((item) => item.info.username === username)
    if (!account || account.password !== password) return fail('用户名或密码错误')
    return ok({ token: account.token })
  }),

  http.post(apiUrl('/auth/logout'), () => ok(null)),
]

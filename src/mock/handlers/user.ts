import { http } from 'msw'
import { findAccountByToken } from '../data/user'
import { apiUrl, getToken, ok, unauthorized } from '../utils'

export const userHandlers = [
  http.get(apiUrl('/user/info'), ({ request }) => {
    const account = findAccountByToken(getToken(request))
    if (!account) return unauthorized()
    return ok(account.info)
  }),
]

import type { UserInfo } from '@/api/user/types'

interface MockAccount {
  password: string
  token: string
  info: UserInfo
}

export const accounts: MockAccount[] = [
  {
    password: '123456',
    token: 'mock-token-admin',
    info: {
      id: 1,
      username: 'admin',
      nickname: '管理员',
      avatar: '',
      roles: ['admin'],
      permissions: ['*:*:*'],
    },
  },
]

export const findAccountByToken = (token: string) => accounts.find((item) => item.token === token)

export interface UserInfo {
  id: number
  username: string
  nickname: string
  /** 头像地址，为空时显示默认头像 */
  avatar: string
  /** 角色标识，如 ['admin'] */
  roles: string[]
  /** 按钮权限码，如 ['system:user:add']；'*:*:*' 表示全部权限 */
  permissions: string[]
}

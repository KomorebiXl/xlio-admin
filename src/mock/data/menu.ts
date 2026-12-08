import type { MenuItem } from '@/api/menu/types'

/** 与 router/routes/modules 中的示例路由一一对应，第 4 步接入后删除本地模块 */
export const menuList: MenuItem[] = [
  {
    path: '/system',
    component: 'Layout',
    redirect: '/system/user',
    meta: { title: '系统管理', icon: 'Setting' },
    children: [
      {
        path: 'user',
        name: 'SystemUser',
        component: 'system/user/index',
        meta: { title: '用户管理', icon: 'User' },
      },
      {
        path: 'role',
        name: 'SystemRole',
        component: 'system/role/index',
        meta: { title: '角色管理', icon: 'UserFilled' },
      },
    ],
  },
  {
    path: '/nested',
    component: 'Layout',
    redirect: '/nested/menu1/menu1-1',
    meta: { title: '多级菜单', icon: 'svg:menu' },
    children: [
      {
        path: 'menu1',
        redirect: '/nested/menu1/menu1-1',
        meta: { title: '菜单 1' },
        children: [
          {
            path: 'menu1-1',
            name: 'NestedMenu1-1',
            component: 'nested/menu1-1/index',
            meta: { title: '菜单 1-1' },
          },
          {
            path: 'menu1-2',
            name: 'NestedMenu1-2',
            component: 'nested/menu1-2/index',
            meta: { title: '菜单 1-2' },
          },
        ],
      },
      {
        path: 'menu2',
        name: 'NestedMenu2',
        component: 'nested/menu2/index',
        meta: { title: '菜单 2' },
      },
    ],
  },
]

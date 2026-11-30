import type { RouteRecordRaw } from 'vue-router'
import { Layout } from '../layout'

/** 多级菜单示例：中间层级不需要 component，子路由会直接渲染到 Layout 的 router-view 里 */
const nestedRoutes: RouteRecordRaw[] = [
  {
    path: '/nested',
    component: Layout,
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
            component: () => import('@/views/nested/menu1-1/index.vue'),
            meta: { title: '菜单 1-1' },
          },
          {
            path: 'menu1-2',
            name: 'NestedMenu1-2',
            component: () => import('@/views/nested/menu1-2/index.vue'),
            meta: { title: '菜单 1-2' },
          },
        ],
      },
      {
        path: 'menu2',
        name: 'NestedMenu2',
        component: () => import('@/views/nested/menu2/index.vue'),
        meta: { title: '菜单 2' },
      },
    ],
  },
]

export default nestedRoutes

import type { RouteRecordRaw } from 'vue-router'
import { Layout } from './layout'
import systemRoutes from './modules/system'
import nestedRoutes from './modules/nested'

/** 静态路由：无需权限，所有人可见（第 4 步接入动态路由后再拆分） */
export const constantRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    component: Layout,
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/index.vue'),
        meta: { title: '首页', icon: 'HomeFilled' },
      },
    ],
  },
  ...systemRoutes,
  ...nestedRoutes,
  // 404 必须放在最后
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', hidden: true },
  },
]

import type { RouteMeta } from 'vue-router'

/** 后端返回的菜单项，第 4 步由 generateRoutes 转成路由 */
export interface MenuItem {
  path: string
  name?: string
  /**
   * 页面组件路径：
   * - 顶层菜单固定为 'Layout'
   * - 中间层级不填
   * - 叶子节点为 views 下的相对路径，如 'system/user/index' → src/views/system/user/index.vue
   */
  component?: string
  redirect?: string
  meta: RouteMeta
  children?: MenuItem[]
}

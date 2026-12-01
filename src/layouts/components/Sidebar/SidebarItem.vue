<script setup lang="ts">
import type { RouteRecordRaw } from 'vue-router'

interface Props {
  item: RouteRecordRaw
  /** 父级菜单的完整路径 */
  basePath?: string
}

const props = withDefaults(defineProps<Props>(), { basePath: '' })

/** 拼接路径：绝对路径直接返回，相对路径拼到 base 后面 */
const joinPath = (base: string, path: string) => {
  if (path.startsWith('/')) return path
  if (!path) return base
  return `${base.replace(/\/+$/, '')}/${path}`
}

const fullPath = computed(() => joinPath(props.basePath, props.item.path))

const visibleChildren = computed(() =>
  (props.item.children ?? []).filter((child) => !child.meta?.hidden),
)

/**
 * 需要直接渲染成菜单项的路由：
 * - 没有可见子路由 → 自身
 * - 只有一个可见子路由，且它没有下级 → 这个子路由（如 `/` 下的首页）
 * - 其他情况返回 undefined，渲染成子菜单
 */
const onlyItem = computed(() => {
  const children = visibleChildren.value
  if (children.length === 0) return { route: props.item, path: fullPath.value }

  const [child] = children
  const hasGrandChildren = child.children?.some((c) => !c.meta?.hidden)
  if (children.length === 1 && !hasGrandChildren) {
    return { route: child, path: joinPath(fullPath.value, child.path) }
  }
  return undefined
})
</script>

<template>
  <template v-if="!item.meta?.hidden">
    <el-menu-item v-if="onlyItem" :index="onlyItem.path">
      <AppIcon v-if="onlyItem.route.meta?.icon" :name="onlyItem.route.meta.icon" />
      <template #title>{{ onlyItem.route.meta?.title }}</template>
    </el-menu-item>

    <el-sub-menu v-else :index="fullPath">
      <template #title>
        <AppIcon v-if="item.meta?.icon" :name="item.meta.icon" />
        <span>{{ item.meta?.title }}</span>
      </template>
      <SidebarItem
        v-for="child in visibleChildren"
        :key="child.path"
        :item="child"
        :base-path="fullPath"
      />
    </el-sub-menu>
  </template>
</template>

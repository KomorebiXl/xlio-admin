<script setup lang="ts">
import type { RouteLocationMatched } from 'vue-router'
import { ArrowRight } from '@element-plus/icons-vue'

interface BreadcrumbItem {
  title: string
  icon?: string
  /** 可跳转的路径；为空表示不可点击 */
  to?: string
}

const route = useRoute()

const HOME: BreadcrumbItem = { title: '首页', icon: 'HomeFilled', to: '/' }

/** 中间层级只有带 redirect 的才可点击（点了会跳到它的默认子页面） */
const toItem = (record: RouteLocationMatched): BreadcrumbItem => ({
  title: record.meta.title as string,
  icon: record.meta.icon,
  to: record.redirect ? record.path : undefined,
})

const items = computed<BreadcrumbItem[]>(() => {
  const matched = route.matched.filter((record) => record.meta.title).map(toItem)
  // 当前不在首页时，最前面补一个“首页”
  const list = route.name === 'Dashboard' ? matched : [HOME, ...matched]
  // 最后一项是当前页，不可点击
  return list.map((item, index) => (index === list.length - 1 ? { ...item, to: undefined } : item))
})
</script>

<template>
  <el-breadcrumb class="breadcrumb" :separator-icon="ArrowRight">
    <transition-group name="breadcrumb">
      <el-breadcrumb-item v-for="item in items" :key="item.title" :to="item.to">
        <AppIcon v-if="item.icon" :name="item.icon" />
        <span>{{ item.title }}</span>
      </el-breadcrumb-item>
    </transition-group>
  </el-breadcrumb>
</template>

<style scoped lang="scss">
.breadcrumb {
  // 内容区：图标 + 文字，做成小胶囊
  :deep(.el-breadcrumb__inner) {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 4px 8px;
    font-weight: 400;
    color: var(--el-text-color-secondary);
    border-radius: 6px;
    transition:
      color 0.2s,
      background-color 0.2s;
  }

  // 可点击的层级：悬停时浅色背景 + 主题色，和菜单悬停呼应
  :deep(.el-breadcrumb__inner.is-link:hover) {
    color: var(--el-color-primary);
    background-color: var(--el-fill-color-light);
  }

  // 当前页：加深加粗
  :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
    font-weight: 500;
    color: var(--el-text-color-primary);
  }

  // 分隔符：箭头缩小、颜色变淡，和两边拉开一点
  :deep(.el-breadcrumb__separator) {
    margin: 0 2px;
    font-size: 12px;
    color: var(--el-text-color-placeholder);
  }
}

// 切换页面时，新的层级从右侧滑入
.breadcrumb-enter-active,
.breadcrumb-leave-active {
  transition: all 0.25s;
}

.breadcrumb-enter-from,
.breadcrumb-leave-to {
  opacity: 0;
  transform: translateX(8px);
}

.breadcrumb-leave-active {
  position: absolute;
}
</style>

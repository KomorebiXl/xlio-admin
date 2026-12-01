<script setup lang="ts">
import { constantRoutes } from '@/router/routes'
import { useAppStore } from '@/stores/modules/app'
import SidebarItem from './SidebarItem.vue'

const route = useRoute()
const appStore = useAppStore()

// 第 4 步改为读取权限 store 里过滤后的路由
const menuRoutes = constantRoutes
</script>

<template>
  <aside class="sidebar" :class="{ 'is-collapsed': appStore.collapsed }">
    <div class="sidebar-logo">
      <img src="/favicon.svg" alt="logo" />
      <span v-show="!appStore.collapsed">Xlio Admin</span>
    </div>
    <el-scrollbar class="sidebar-menu">
      <el-menu
        :default-active="route.path"
        :collapse="appStore.collapsed"
        :collapse-transition="false"
        router
      >
        <SidebarItem v-for="item in menuRoutes" :key="item.path" :item="item" />
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<style scoped lang="scss">
.sidebar {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: $sidebar-width;
  overflow: hidden;
  background-color: var(--el-bg-color);
  border-right: 1px solid var(--el-border-color-light);
  transition: width 0.25s;

  &.is-collapsed {
    width: $sidebar-collapsed-width;
  }
}

.sidebar-logo {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: $header-height;
  font-size: 16px;
  font-weight: 600;
  color: var(--el-text-color-primary);
  white-space: nowrap;
  border-bottom: 1px solid var(--el-border-color-light);

  img {
    width: 28px;
    height: 28px;
  }
}

.sidebar-menu {
  flex: 1;

  .el-menu {
    --el-menu-item-height: 44px;
    --el-menu-sub-item-height: 40px;
    --el-menu-base-level-padding: 12px;
    --el-menu-hover-bg-color: var(--el-fill-color-light);

    padding: 4px 0;
    border-right: none;
  }

  // 折叠时铺满侧边栏宽度，不用 el-menu 自己算的宽度
  .el-menu--collapse {
    width: auto;
  }

  // 菜单项、子菜单标题：左右留边距 + 圆角
  :deep(.el-menu-item),
  :deep(.el-sub-menu__title) {
    position: relative;
    z-index: 1;
    margin: 2px 8px;
    border-radius: 8px;

    .el-icon {
      transition: transform 0.2s;
    }

    // 悬停时图标轻轻右移
    &:hover .el-icon {
      transform: translateX(2px);
    }
  }

  // 展开的子菜单：左侧加一条层级引导线，对齐父级图标中心
  :deep(.el-menu--inline) {
    position: relative;

    &::before {
      position: absolute;
      top: 4px;
      bottom: 4px;
      left: 32px; // 外边距 8 + 内边距 12 + 图标半宽 12
      width: 1px;
      content: '';
      background-color: var(--el-border-color);
    }

    // 每深一级，引导线右移一个层级缩进（--el-menu-level-padding 默认 20px）
    .el-menu--inline::before {
      left: 52px;
    }
  }

  // 选中项：浅色主题色背景 + 左侧半包围描边（形状类似 `[`）
  :deep(.el-menu-item.is-active),
  :deep(.el-menu--collapse .el-sub-menu.is-active > .el-sub-menu__title) {
    position: relative;
    background-color: var(--el-color-primary-light-9);

    &::before {
      position: absolute;
      inset: 0 auto 0 0;
      width: 16px; // 上下边的长度
      pointer-events: none;
      content: '';
      border: 2px solid var(--el-color-primary);
      border-right: none;
      border-radius: 8px 0 0 8px; // 和菜单项圆角一致
      animation: bracket-in 0.25s ease-out;
    }
  }
}

// 选中时描边从左侧“画”出来
@keyframes bracket-in {
  from {
    width: 0;
    opacity: 0;
  }

  to {
    width: 16px;
    opacity: 1;
  }
}
</style>

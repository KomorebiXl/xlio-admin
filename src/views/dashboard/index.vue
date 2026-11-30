<template>
  <el-card shadow="never">
    <h2>欢迎使用 Xlio Admin</h2>
    <!-- AppIcon 示例：Element Plus 图标 + 本地 svg -->
    <div class="icon-demo">
      <AppIcon name="HomeFilled" :size="24" />
      <AppIcon name="svg:menu" :size="24" />
      <AppIcon name="svg:menu" :size="24" color="var(--el-color-primary)" />
    </div>
  </el-card>
</template>

<style scoped lang="scss">
.icon-demo {
  display: flex;
  gap: 16px;
}
</style>

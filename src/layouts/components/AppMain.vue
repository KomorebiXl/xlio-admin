<template>
  <main class="app-main">
    <router-view />
  </main>
</template>

<style scoped lang="scss">
.app-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: var(--el-bg-color-page);
}
</style>

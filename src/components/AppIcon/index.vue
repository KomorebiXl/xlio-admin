<script setup lang="ts">
import type { Component } from 'vue'
import * as EpIcons from '@element-plus/icons-vue'

interface Props {
  /** 图标名：无前缀为 Element Plus 图标，`svg:` 前缀为 src/assets/icons 下的本地 svg */
  name: string
  size?: number | string
  color?: string
}

const props = defineProps<Props>()

const SVG_PREFIX = 'svg:'

// 本地 svg 以原始文本读入，key 为相对 icons 目录的路径（不含扩展名），如 `menu`、`system/user`
const svgModules = import.meta.glob<string>('/src/assets/icons/**/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const svgMap: Record<string, string> = Object.fromEntries(
  Object.entries(svgModules).map(([path, raw]) => [
    path.replace('/src/assets/icons/', '').replace(/\.svg$/, ''),
    raw,
  ]),
)

const isSvg = computed(() => props.name.startsWith(SVG_PREFIX))

const svgRaw = computed(() =>
  isSvg.value ? svgMap[props.name.slice(SVG_PREFIX.length)] : undefined,
)

const epIcon = computed(() =>
  isSvg.value ? undefined : (EpIcons as Record<string, Component>)[props.name],
)

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!svgRaw.value && !epIcon.value) {
      console.warn(`[AppIcon] 未找到图标：${props.name}`)
    }
  })
}
</script>

<template>
  <el-icon :size="size" :color="color">
    <!-- 仅渲染项目内的本地 svg 文件，内容可信 -->
    <!-- eslint-disable-next-line vue/no-v-html -->
    <span v-if="svgRaw" class="app-icon-svg" v-html="svgRaw" />
    <component :is="epIcon" v-else-if="epIcon" />
  </el-icon>
</template>

<style scoped lang="scss">
.app-icon-svg {
  display: contents;
}
</style>

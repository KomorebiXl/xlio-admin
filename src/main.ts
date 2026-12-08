import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'

import 'element-plus/theme-chalk/dark/css-vars.css'
import '@/styles/index.scss'

/** 按 VITE_USE_MOCK 启动 MSW；动态 import，关闭时不会加载 mock 代码 */
const enableMocking = async () => {
  if (import.meta.env.VITE_USE_MOCK !== 'true') return

  const { worker } = await import('@/mock/browser')
  await worker.start({
    // 没写 mock 的请求（静态资源、真实接口）直接放行，不在控制台警告
    onUnhandledFrame: 'bypass',
    serviceWorker: {
      url: `${import.meta.env.BASE_URL}mockServiceWorker.js`,
    },
  })
}

const bootstrap = async () => {
  await enableMocking()
  createApp(App).use(createPinia()).use(router).mount('#app')
}

bootstrap()

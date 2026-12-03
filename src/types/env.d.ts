interface ImportMetaEnv {
  /** 接口前缀 */
  readonly VITE_API_BASE_URL: string
  /** 是否启用 MSW mock，值为字符串 'true' / 'false' */
  readonly VITE_USE_MOCK: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

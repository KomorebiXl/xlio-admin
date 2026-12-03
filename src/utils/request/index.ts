import axios, { type AxiosError, type AxiosRequestConfig, type AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'
import 'element-plus/es/components/message/style/css'
import { type ApiResponse, BizError, ResultCode } from './types'

export * from './types'

const service = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
})

const HTTP_ERROR_MESSAGE: Record<number, string> = {
  400: '请求参数错误',
  403: '没有权限访问',
  404: '请求的资源不存在',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务暂不可用',
  504: '网关超时',
}

// TODO(第 4 步)：清除登录状态并跳转登录页
const handleUnauthorized = () => {
  ElMessage.error('登录已过期，请重新登录')
}

const getHttpErrorMessage = (error: AxiosError<ApiResponse>) => {
  if (error.code === 'ECONNABORTED') return '请求超时，请稍后重试'
  if (!error.response) return '网络连接异常'
  return (
    error.response.data?.message ||
    HTTP_ERROR_MESSAGE[error.response.status] ||
    `请求失败（${error.response.status}）`
  )
}

service.interceptors.request.use((config) => {
  // TODO(第 4 步)：从 user store 取 token 写入 Authorization
  return config
})

service.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { code, message } = response.data
    if (code === ResultCode.SUCCESS) return response

    if (code === ResultCode.UNAUTHORIZED) handleUnauthorized()
    else ElMessage.error(message || '请求失败')
    return Promise.reject(new BizError(message, code))
  },
  (error: AxiosError<ApiResponse>) => {
    // 主动取消的请求不提示
    if (axios.isCancel(error)) return Promise.reject(error)

    if (error.response?.status === 401) handleUnauthorized()
    else ElMessage.error(getHttpErrorMessage(error))
    return Promise.reject(error)
  },
)

/** 发起请求，成功时直接返回 data，失败时抛错 */
export const request = async <T = unknown>(config: AxiosRequestConfig) => {
  const { data } = await service.request<ApiResponse<T>>(config)
  return data.data
}

/** 发起请求，返回 [err, data] 元组，不抛错 */
export const requestTo = async <T = unknown>(
  config: AxiosRequestConfig,
): Promise<[Error, undefined] | [null, T]> => {
  try {
    return [null, await request<T>(config)]
  } catch (err) {
    return [err as Error, undefined]
  }
}

export default service

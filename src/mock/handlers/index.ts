import type { AnyHandler } from 'msw'
import { authHandlers } from './auth'
import { menuHandlers } from './menu'
import { userHandlers } from './user'

export const handlers: AnyHandler[] = [...authHandlers, ...userHandlers, ...menuHandlers]

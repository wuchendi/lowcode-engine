import type { IPublicModelPreference } from '@cdlab996/lowcode-types'
import { getLogger } from './logger'

const logger = getLogger({ level: 'warn', bizName: 'Preference' })
const STORAGE_KEY_PREFIX = 'ale'

// Fallback when localStorage is unavailable (private mode, quota, sandbox)
const memoryStorage = new Map<string, string>()

function readStorage(key: string): any {
  let raw: string | null | undefined
  try {
    raw = localStorage.getItem(key)
  } catch {
    raw = memoryStorage.get(key)
  }
  if (raw === null || raw === undefined) return undefined
  try {
    return JSON.parse(raw)
  } catch {
    return raw
  }
}

function writeStorage(key: string, value: any): void {
  try {
    if (value === undefined) {
      localStorage.removeItem(key)
    } else {
      localStorage.setItem(key, JSON.stringify(value))
    }
  } catch {
    if (value === undefined) {
      memoryStorage.delete(key)
    } else {
      memoryStorage.set(key, JSON.stringify(value))
    }
  }
}

/**
 * used to store user preferences, such as pinned status of a pannel.
 * save to local storage.
 */
export default class Preference implements IPublicModelPreference {
  getStorageKey(key: string, module?: string): string {
    const moduleKey = module || '__inner__'
    return `${STORAGE_KEY_PREFIX}_${moduleKey}.${key}`
  }

  set(key: string, value: any, module?: string): void {
    if (!key || typeof key !== 'string' || key.length === 0) {
      logger.error('Invalid key when setting preference', key)
      return
    }
    const storageKey = this.getStorageKey(key, module)
    logger.debug('storageKey:', storageKey, 'set with value:', value)
    writeStorage(storageKey, value)
  }

  get(key: string, module: string): any {
    if (!key || typeof key !== 'string' || key.length === 0) {
      logger.error('Invalid key when getting from preference', key)
      return
    }
    const storageKey = this.getStorageKey(key, module)
    const result = readStorage(storageKey)
    logger.debug('storageKey:', storageKey, 'get with result:', result)
    return result
  }

  /**
   * check if local storage contain certain key
   *
   * @param {string} key
   * @param {string} module
   */
  contains(key: string, module: string): boolean {
    if (!key || typeof key !== 'string' || key.length === 0) {
      logger.error('Invalid key when getting from preference', key)
      return false
    }
    const storageKey = this.getStorageKey(key, module)
    const result = readStorage(storageKey)

    return !(result === undefined || result === null)
  }
}

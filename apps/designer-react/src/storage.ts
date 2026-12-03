import type { IPublicTypeProjectSchema } from '@cdlab996/lowcode-types'

const KEY = 'lowcode-react-project'

/** The project saved in this browser, if any. */
export function loadProject(): IPublicTypeProjectSchema | undefined {
  const text = window.localStorage.getItem(KEY)
  if (!text) return undefined
  try {
    return JSON.parse(text)
  } catch {
    return undefined
  }
}

export function saveProject(schema: IPublicTypeProjectSchema) {
  window.localStorage.setItem(KEY, JSON.stringify(schema))
}

export function clearProject() {
  window.localStorage.removeItem(KEY)
}

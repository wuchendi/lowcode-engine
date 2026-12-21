import type {
  ProjectRecord,
  ProjectStorage,
} from '@cdlab996/lowcode-plugin-project/runtime'

export const storage: ProjectStorage = {
  async load() {
    const response = await fetch('/api/project')
    // 没有保存过：设计器从示例开始
    if (response.status === 404) return undefined
    return response.json()
  },
  async save(record: ProjectRecord) {
    await fetch('/api/project', {
      method: 'PUT',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(record),
    })
  },
  async clear() {
    await fetch('/api/project', { method: 'DELETE' })
  },
}

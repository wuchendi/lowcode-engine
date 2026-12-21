import { appAdapter } from '@cdlab996/lowcode-react'
import { createApp } from '@cdlab996/lowcode-renderer-core'
import type { ProjectSchema } from '@cdlab996/lowcode-types'

const schema: ProjectSchema = await fetch('/api/project').then((res) =>
  res.json(),
)

const app = createApp(appAdapter, {
  schema: schema as never,
  packages: [
    {
      package: '@cdlab996/lowcode-materials-antd',
      library: 'Cdlab996LowcodeMaterialsAntd',
      urls: ['/runtime/antd/index.js'],
    },
  ],
  locale: 'zh-CN',
})

await app.mount(document.getElementById('app')!, { page: 'home' })
// 之后由你的路由调用
app.setPage('about')
app.setLocale('en-US')

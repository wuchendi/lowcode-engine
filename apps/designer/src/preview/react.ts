import {
  createLocalProjectStorage,
  DEFAULT_LOCALE,
  findPage,
  LOCALES,
  renderPreviewNav,
} from '@cdlab996/lowcode-plugin-project/runtime'
import type { appAdapter } from '@cdlab996/lowcode-react'
import { createApp } from '@cdlab996/lowcode-renderer-core'

declare global {
  interface Window {
    LowCodeReact: { appAdapter: typeof appAdapter }
  }
}

/**
 * Renders the page of `?page=` (the first one by default) of the saved
 * project in the locale of `?locale=`.
 */
void (async () => {
  const saved = await createLocalProjectStorage(
    window.localStorage,
    'react',
  ).load()
  const schema = saved?.schema ?? {}
  // The page already loads React and lodash
  const packages = (saved?.packages ?? []).filter(
    (pkg) => pkg.package !== 'lodash',
  )
  const params = new URLSearchParams(window.location.search)
  const locale = params.get('locale') ?? DEFAULT_LOCALE
  const app = createApp(window.LowCodeReact.appAdapter, {
    schema: schema as never,
    packages: packages as never,
    locale,
  })
  const page = params.get('page')
  const messages = saved?.schema?.i18n ?? {}
  renderPreviewNav(
    app.pages,
    findPage(app.pages, page),
    LOCALES.filter(({ value }) => value in messages),
    locale,
    params,
  )
  await app.mount(document.getElementById('lce-container')!, { page })
})()

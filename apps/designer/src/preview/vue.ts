import {
  createLocalProjectStorage,
  DEFAULT_LOCALE,
  findPage,
  LOCALES,
  renderPreviewNav,
} from '@cdlab996/lowcode-plugin-project/runtime'
import { createApp } from '@cdlab996/lowcode-renderer-core'
import type * as LowcodeVue from '@cdlab996/lowcode-vue3'
import { runtime, runtimeFiles } from '../runtime'
import { loadScript } from './load-script'

/**
 * Renders the page of `?page=` (the first one by default) of the saved
 * project in the locale of `?locale=`.
 */
void (async () => {
  await loadScript(runtimeFiles.vue!)
  await loadScript(runtimeFiles.renderer)
  const { appAdapter } = (
    window as unknown as { LCVueRenderer: typeof LowcodeVue }
  ).LCVueRenderer

  const saved = await createLocalProjectStorage(
    window.localStorage,
    runtime,
  ).load()
  const schema = saved?.schema ?? {}
  const params = new URLSearchParams(window.location.search)
  const locale = params.get('locale') ?? DEFAULT_LOCALE
  const app = createApp(appAdapter, {
    schema: schema as never,
    packages: (saved?.packages ?? []) as never,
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

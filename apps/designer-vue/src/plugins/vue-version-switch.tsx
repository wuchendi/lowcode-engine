import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { Segmented } from 'antd'
import React from 'react'
import { intl } from '@/locale'
import { projectPlugins } from '@/project'
import type { VueVersion } from '@/version'
import { vueVersion } from '@/version'

const versions: { label: string; value: VueVersion }[] = [
  { label: 'Vue 2.7', value: 2 },
  { label: 'Vue 3', value: 3 },
]

/** Saves the current project, then reloads the designer with `?vue=<version>`. */
async function switchTo(version: VueVersion) {
  if (version === vueVersion) return
  await projectPlugins.save()
  const url = new URL(window.location.href)
  url.searchParams.set('vue', String(version))
  window.location.assign(url)
}

/** The Vue version of the designer, switched by reloading it. */
function VueVersionSwitch() {
  return (
    <div
      title={intl('SwitchVueVersion')}
      className="tw:ml-3 tw:flex tw:items-center"
    >
      <Segmented
        className="lowcode-vue-version-switch"
        options={versions}
        value={vueVersion}
        onChange={(value) => {
          switchTo(value).catch((error) => console.error(error))
        }}
      />
    </div>
  )
}

/** The Vue version switch at the left of the top bar. */
const VueVersionSwitchPlugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    ctx.skeleton.add({
      name: 'vueVersionSwitch',
      area: 'topArea',
      type: 'Widget',
      props: { align: 'left' },
      content: <VueVersionSwitch />,
    })
  },
})
VueVersionSwitchPlugin.pluginName = 'VueVersionSwitchPlugin'

export default VueVersionSwitchPlugin

import type { ProjectApis } from '@cdlab996/lowcode-plugin-project'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { Segmented } from 'antd'
import React from 'react'
import { intl } from '@/locale'
import { projectPlugins } from '@/project'
import type { Runtime } from '@/runtime'
import { runtime } from '@/runtime'

const runtimes: { label: string; value: Runtime }[] = [
  { label: 'React', value: 'react' },
  { label: 'Vue 3', value: 'vue3' },
  { label: 'Vue 2.7', value: 'vue2' },
]

/** Saves the current project, then reloads the designer with `?runtime=`. */
async function switchTo(engine: ProjectApis, next: Runtime) {
  if (next === runtime) return
  await projectPlugins.save(engine)
  const url = new URL(window.location.href)
  url.searchParams.set('runtime', next)
  window.location.assign(url)
}

/** The runtime of the canvas, switched by reloading the designer. */
function RuntimeSwitch({ engine }: { engine: ProjectApis }) {
  return (
    <div
      title={intl('SwitchRuntime')}
      className="tw:ml-3 tw:flex tw:items-center"
    >
      <Segmented
        className="lowcode-runtime-switch"
        options={runtimes}
        value={runtime}
        onChange={(value) => {
          switchTo(engine, value).catch((error) => console.error(error))
        }}
      />
    </div>
  )
}

/** The runtime switch at the left of the top bar. */
const RuntimeSwitchPlugin = (ctx: IPublicModelPluginContext) => ({
  init() {
    ctx.skeleton.add({
      name: 'runtimeSwitch',
      area: 'topArea',
      type: 'Widget',
      props: { align: 'left' },
      content: <RuntimeSwitch engine={ctx} />,
    })
  },
})
RuntimeSwitchPlugin.pluginName = 'RuntimeSwitchPlugin'

export default RuntimeSwitchPlugin

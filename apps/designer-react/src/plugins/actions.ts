import { Button, Dialog, Message } from '@alifd/next'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { createElement as h } from 'react'
import { intl } from '../locale'
import { clearProject, saveProject } from '../storage'

/** Save, preview and reset buttons in the top bar. */
const actions = (ctx: IPublicModelPluginContext) => ({
  init() {
    const { project, skeleton } = ctx
    const save = () => {
      saveProject(project.exportSchema(IPublicEnumTransformStage.Save))
    }
    const button = (name: string, label: string, onClick: () => void) =>
      skeleton.add({
        name,
        area: 'topArea',
        type: 'Widget',
        props: { align: 'right' },
        content: h(Button, { onClick }, label),
      })
    button('reset', intl('Reset'), () =>
      Dialog.confirm({
        title: intl('Reset'),
        content: intl('ResetConfirm'),
        locale: { ok: intl('Ok'), cancel: intl('Cancel') },
        onOk: () => {
          clearProject()
          window.location.reload()
        },
      }),
    )
    button('save', intl('Save'), () => {
      save()
      Message.success(intl('Saved'))
    })
    button('preview', intl('Preview'), () => {
      save()
      window.open(new URL('preview.html', window.location.href))
    })
  },
})

actions.pluginName = 'actions'

export default actions

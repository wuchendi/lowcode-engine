import { definePlugin } from '@cdlab996/lowcode-engine'
import { DragObjectType } from '@cdlab996/lowcode-types'

// #region from
export const DragButton = definePlugin({
  name: 'dragButton',
  setup({ canvas, onDispose }) {
    const source = document.querySelector('.my-button')
    if (!source) return
    const stop = canvas.dragon?.from(source, () => ({
      type: DragObjectType.NodeData,
      data: { componentName: 'Button', children: '按钮' },
    }))
    onDispose(() => stop?.())
  },
})
// #endregion from

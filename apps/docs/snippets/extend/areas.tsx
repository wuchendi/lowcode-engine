import { FlagOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'

const Mark = ({ text }: { text: string }) => (
  <div style={{ padding: 8, background: '#fff1b8', textAlign: 'center' }}>
    {text}
  </div>
)

/** 每个位置放一个内容，用来看它们在哪里 */
export const Areas = definePlugin({
  name: 'areas',
  setup({ workbench }) {
    for (const area of ['top', 'subTop', 'toolbar'] as const) {
      workbench.add({
        type: 'widget',
        area,
        align: area === 'top' ? 'center' : 'left',
        name: `area-${area}`,
        content: Mark,
        contentProps: { text: area },
      })
    }
    workbench.add({
      type: 'widget',
      area: 'left',
      name: 'area-left',
      title: 'left',
      icon: <FlagOutlined />,
      onClick: () => {},
    })
    workbench
      .add({
        type: 'panel',
        area: 'bottom',
        name: 'area-bottom',
        title: 'bottom',
        content: Mark,
        contentProps: { text: 'bottom' },
      })
      .show()
    workbench.add({
      type: 'panel',
      area: 'right',
      name: 'area-right',
      title: 'right',
      content: Mark,
      contentProps: { text: 'right' },
    })
  },
})

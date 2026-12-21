import { UnorderedListOutlined } from '@ant-design/icons'
import { definePlugin } from '@cdlab996/lowcode-engine'

// #region panel
const TodoPane = () => <div style={{ padding: 16 }}>待办</div>

export const Todo = definePlugin({
  name: 'todo',
  setup({ workbench }) {
    const pane = workbench.add({
      type: 'panel',
      area: 'left',
      name: 'todo',
      title: '待办',
      icon: <UnorderedListOutlined />,
      content: TodoPane,
      width: 300,
      needsCanvas: true,
    })
    pane.onChangeVisible((visible) => console.log(visible))
  },
})
// #endregion panel

// #region widget
export const PublishButton = definePlugin({
  name: 'publishButton',
  setup({ workbench, project }) {
    workbench.add({
      type: 'widget',
      area: 'top',
      align: 'right',
      name: 'publish',
      title: '发布',
      onClick: () => console.log(project.exportSchema()),
    })
    // 其他插件加的面板，按名字取
    workbench.get('outlinePane')?.show()
  },
})
// #endregion widget

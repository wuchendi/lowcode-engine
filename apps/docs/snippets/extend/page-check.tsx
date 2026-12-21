import { CheckCircleOutlined } from '@ant-design/icons'
import { definePlugin, observer, useEngine } from '@cdlab996/lowcode-engine'
import type { DocumentNode, Project } from '@cdlab996/lowcode-types'
import { Alert, Button, Flex, Result } from 'antd'

// #region rules
interface Problem {
  node: DocumentNode
  text: string
}

export interface Rule {
  component: string
  text: string
  /** 返回 true 表示有问题 */
  test(node: DocumentNode): boolean
}

const defaultRules: Rule[] = [
  {
    component: 'Button',
    text: '按钮没有绑定点击事件',
    test: (node) => !node.getPropValue('onClick'),
  },
  {
    component: 'Image',
    text: '图片没有填地址',
    test: (node) => !node.getPropValue('src'),
  },
]

function check(project: Project, rules: Rule[]): Problem[] {
  const problems: Problem[] = []
  const visit = (node: DocumentNode) => {
    for (const rule of rules) {
      if (node.componentName === rule.component && rule.test(node)) {
        problems.push({ node, text: rule.text })
      }
    }
    node.children?.forEach(visit)
  }
  const root = project.currentDocument?.root
  if (root) visit(root)
  return problems
}
// #endregion rules

// #region pane
const CheckPane = observer(({ rules }: { rules: Rule[] }) => {
  const { project, canvas } = useEngine()
  const problems = check(project, rules)
  if (!problems.length) return <Result status="success" title="没有问题" />

  const locate = (node: DocumentNode) => {
    node.select()
    canvas.scrollToNode(node)
  }
  return (
    <Flex vertical gap={8} style={{ padding: 16 }}>
      {problems.map(({ node, text }) => (
        <Alert
          key={`${node.id}${text}`}
          type="warning"
          title={text}
          action={
            <Button size="small" onClick={() => locate(node)}>
              定位
            </Button>
          }
        />
      ))}
    </Flex>
  )
})
// #endregion pane

// #region plugin
export const PageCheck = definePlugin({
  name: 'pageCheck',
  setup(
    { workbench, project, command, hotkey },
    { rules = [] }: { rules?: Rule[] } = {},
  ) {
    const all = [...defaultRules, ...rules]
    const pane = workbench.add({
      type: 'panel',
      area: 'left',
      name: 'pageCheck',
      title: '页面检查',
      icon: <CheckCircleOutlined />,
      content: CheckPane,
      contentProps: { rules: all },
      width: 320,
      needsCanvas: true,
    })

    command.registerCommand({
      name: 'open',
      description: '打开页面检查',
      handler: () => pane.show(),
    })
    hotkey.bind('mod+shift+k', (event) => {
      event.preventDefault()
      command.executeCommand('pageCheck:open')
    })

    // 其他插件用 plugins.get(PageCheck) 拿到
    return { count: () => check(project, all).length }
  },
})
// #endregion plugin

// #region use
export const PublishGuard = definePlugin({
  name: 'publishGuard',
  dependencies: ['pageCheck'],
  setup({ workbench, plugins, command }) {
    workbench.add({
      type: 'widget',
      area: 'top',
      align: 'right',
      name: 'publishGuard',
      title: '发布',
      onClick: () => {
        if (plugins.get(PageCheck)?.count()) {
          command.executeCommand('pageCheck:open')
        } else {
          console.log('发布')
        }
      },
    })
  },
})
// #endregion use

import {
  createEngine,
  createIntl,
  observer,
  openContextMenu,
  PopupContext,
  useEngine,
} from '@cdlab996/lowcode-engine'
import type { SettingsPopup } from '@cdlab996/lowcode-types'
import { Button } from 'antd'
import { useContext, useMemo } from 'react'

// #region create
const engine = createEngine({
  container: document.getElementById('app')!,
  config: { simulatorUrl: ['/simulator/react.js', '/simulator/react.css'] },
  plugins: [],
})

await engine.start()

// 离开这个页面时
await engine.dispose()
// #endregion create

// #region observer
export const NodeCount = observer(() => {
  const { project } = useEngine()
  return (
    <span>{project.currentDocument?.root?.children?.size ?? 0} 个组件</span>
  )
})
// #endregion observer

// #region intl
const { intl } = createIntl({
  'zh-CN': { selected: '选中了 {count} 个' },
  'en-US': { selected: '{count} selected' },
})

intl('selected', { count: 2 }) // 选中了 2 个
// #endregion intl

// #region menu
export const MoreButton = () => (
  <Button
    onClick={(event) =>
      openContextMenu(
        [
          { name: 'copy', title: '复制', action: () => {} },
          { name: 'remove', title: '删除', action: () => {} },
        ],
        event,
      )
    }
  >
    更多
  </Button>
)
// #endregion menu

// #region popup
export const DetailButton = () => {
  const popups: SettingsPopup = useContext(PopupContext)
  const popup = useMemo(() => popups.create({ width: 320 }), [popups])
  return (
    <Button
      onClick={(event) => {
        popup.send(<p>更多设置</p>, '详情')
        popup.show(event.currentTarget)
      }}
    >
      详情
    </Button>
  )
}
// #endregion popup

import { engineConfig } from '@cdlab996/lowcode-editor-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { Component } from 'react'
import type { BuiltinSimulatorHost } from '../host'
import { BorderContainer } from './border-container'
import { BorderDetecting } from './border-detecting'
import BorderResizing from './border-resizing'
import { BorderSelecting } from './border-selecting'
import { InsertionView } from './insertion'
import './bem-tools.css'
import './borders.css'

export class BemTools extends Component<{ host: BuiltinSimulatorHost }> {
  render() {
    const { host } = this.props
    const { designMode } = host
    const { scrollX, scrollY, scale } = host.viewport
    if (designMode === 'live') {
      return null
    }
    return (
      <div
        className="lc-bem-tools"
        style={{
          transform: `translate(${-scrollX * scale}px,${-scrollY * scale}px)`,
        }}
      >
        {!engineConfig.get('disableDetecting') && (
          <BorderDetecting key="hovering" host={host} />
        )}
        <BorderSelecting key="selecting" host={host} />
        {engineConfig.get('enableReactiveContainer') && (
          <BorderContainer key="reactive-container-border" host={host} />
        )}
        <InsertionView key="insertion" host={host} />
        <BorderResizing key="resizing" host={host} />
        {host.designer.bemToolsManager.getAllBemTools().map((tools) => {
          const ToolsCls = tools.item
          return <ToolsCls key={tools.name} host={host} />
        })}
      </div>
    )
  }
}
observer(BemTools)

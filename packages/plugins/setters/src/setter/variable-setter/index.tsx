import type { Engine } from '@cdlab996/lowcode-engine'
import React, { PureComponent } from 'react'

export default class SetterVariable extends PureComponent<any, any> {
  static displayName = 'SetterVariable'
  static isPopup = true

  static show({ prop: field, engine }: { prop: unknown; engine: Engine }) {
    engine.event.emit('variableBindDialog.openDialog', { field })
  }

  render() {
    return (
      <div className="lowcode-setter-variable">Hello LowcodeSetterVariable</div>
    )
  }
}

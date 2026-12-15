import type { Engine } from '@cdlab996/lowcode-engine'
import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import React, { PureComponent } from 'react'

export default class SetterVariable extends PureComponent<any, any> {
  static displayName = 'SetterVariable'
  static isPopup = true

  static show({
    prop: field,
    engine,
  }: {
    prop: IPublicModelSettingField
    engine: Engine
  }) {
    engine.events.emit('variableBindDialog:open', { field })
  }

  render() {
    return (
      <div className="lowcode-setter-variable">Hello LowcodeSetterVariable</div>
    )
  }
}

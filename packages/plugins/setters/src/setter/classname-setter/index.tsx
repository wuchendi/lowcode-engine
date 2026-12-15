import type { Engine } from '@cdlab996/lowcode-engine'
import { EngineContext } from '@cdlab996/lowcode-engine'
import { Select } from 'antd'
import React, { PureComponent } from 'react'
import { currentRoot } from '../../utils'

interface ClassNameSetterProps {
  value?: string
  onChange: (value: string) => void
}

interface ClassNameSetterState {
  dataSource: { value: string; label: string }[]
  selectValue: string[]
}

export default class ClassNameView extends PureComponent<
  ClassNameSetterProps,
  ClassNameSetterState
> {
  static contextType = EngineContext

  declare context: Engine

  static display = 'ClassName'

  constructor(props: ClassNameSetterProps, context: Engine) {
    super(props, context)
    const { value } = props
    this.state = {
      dataSource: this.getClassNameList().map((item) => ({
        value: item,
        label: item,
      })),
      selectValue: value ? value.split(' ') : [],
    }
  }

  getClassNameList = () => {
    const css = currentRoot(this.context.project as never)?.css
    const classNameList: string[] = []
    if (css) {
      const re = /\.?\w+[^{]+\{[^}]*\}/g
      const list = css.match(re)
      list?.map((item) => {
        if (item[0] === '.') {
          let className = item.substring(1, item.indexOf('{'))
          if (className.indexOf(':') >= 0) {
            className = item.substring(1, item.indexOf(':'))
          }
          // Trim leading and trailing spaces
          className = className.replace(/^\s*|\s*$/g, '')
          classNameList.push(className)
        }

        return item
      })
    }

    return classNameList
  }

  handleChange = (value: string[]) => {
    const selectValue = value.filter((item) => item != null).map(String)
    this.props.onChange(selectValue.join(' '))
    this.setState({
      selectValue,
    })
  }

  render() {
    const { dataSource, selectValue } = this.state
    return (
      <Select
        style={{ width: '100%' }}
        aria-label="tag mode"
        mode="tags"
        options={dataSource}
        onChange={this.handleChange}
        value={selectValue}
      />
    )
  }
}

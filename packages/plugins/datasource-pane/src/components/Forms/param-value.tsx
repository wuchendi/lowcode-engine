import { DownOutlined, SwapOutlined } from '@ant-design/icons'
import type { JSExpression } from '@cdlab996/lowcode-protocol'
import { isJSExpression } from '@cdlab996/lowcode-utils'
import {
  Button,
  Dropdown,
  Input,
  InputNumber,
  Select,
  Space,
  Switch,
} from 'antd'
import cn from 'classnames'
import _isArray from 'lodash/isArray'
import _isBoolean from 'lodash/isBoolean'
import _isNumber from 'lodash/isNumber'
import _isPlainObject from 'lodash/isPlainObject'
import React, { PureComponent } from 'react'
import { EditorContext } from '../../utils/editor-context'
import { generateClassName, safeParse } from '../../utils/misc'
import { JSONComp } from './json'
import './param-value.css'
import { intl } from '../../locale'

enum ParamValueEnum {
  STRING = 'string',
  NUMBER = 'number',
  BOOLEAN = 'boolean',
  EXPRSSION = 'expression',
  JSON = 'json',
  JSONSTRING = 'jsonstring',
}

type ParamValueType =
  | 'string'
  | 'number'
  | 'boolean'
  | 'expression'
  | 'jsonstring'
  | 'json'

export interface ParamValueProps {
  className?: string
  style?: React.CSSProperties
  value?: any
  onChange?: (value: any) => void
  /** Optional for callers: filled in by `defaultProps`. */
  types: ParamValueType[]
}

export interface ParamValueState {
  type: ParamValueType
  value: string | number | JSExpression | boolean
}

function isBoolean(val: boolean | string) {
  return _isBoolean(val) || val === 'true' || val === 'false'
}

const TYPE_LABEL_MAP = {
  string: intl('TypeString'),
  number: intl('TypeNumber'),
  boolean: intl('TypeBoolean'),
  expression: intl('TypeExpression'),
  jsonstring: intl('TypeJsonString'),
  json: intl('TypeJson'),
}

class ParamValueComp extends PureComponent<ParamValueProps, ParamValueState> {
  static displayName = 'ParamValue'

  static defaultProps: Pick<ParamValueProps, 'types' | 'className' | 'style'> =
    {
      types: [
        'string',
        'boolean',
        'number',
        'expression',
        'jsonstring',
        'json',
      ],
      className: '',
      style: {},
    }

  state: ParamValueState = {
    type: 'string',
    value: '',
  }

  constructor(props: ParamValueProps) {
    super(props)
    this.state.value = this.props.value
    this.state.type = this.getTypeFromValue(this.props.value)
  }

  // @todo
  getTypeFromValue = (value: any) => {
    if (_isBoolean(value)) {
      return 'boolean'
    } else if (_isNumber(value)) {
      return 'number'
    } else if (_isPlainObject(value) && value.type === 'JSExpression') {
      return 'expression'
    }
    return 'string'
  }

  // @todo does this need another bind?
  handleChange = (value: any) => {
    const { type } = this.state
    if (type === 'json') {
      this.props.onChange?.({
        type: 'JSExpression',
        value,
      })
      return
    }
    this.setState({
      value,
    })
    this.props?.onChange?.(value)
  }

  handleTypeChange = (nextType?: string) => {
    const { types } = this.props
    const { type } = this.state
    let nextRealType = nextType
    let nextValue = this.props.value || ''
    if (!nextRealType) {
      const currentTypeIndex = this.props.types.indexOf(type)
      nextRealType = types[(currentTypeIndex + 1) % types.length]
    }
    switch (nextRealType) {
      case ParamValueEnum.STRING:
        if (isJSExpression(nextValue)) {
          nextValue = nextValue.value
        }
        // nextValue = nextValue.toString();
        break
      case ParamValueEnum.NUMBER:
        nextValue *= 1
        break
      case ParamValueEnum.BOOLEAN:
        if (isBoolean(nextValue)) {
          nextValue =
            nextValue === 'true' ||
            (nextValue && (nextValue as any).value === 'true') ||
            false
        }
        break
      case ParamValueEnum.JSONSTRING:
        nextValue = ''
        break
      case ParamValueEnum.JSON:
        if (isJSExpression(nextValue)) {
          nextValue = nextValue.value
        }
        break
      case ParamValueEnum.EXPRSSION:
        if (!isJSExpression(nextValue)) {
          nextValue = {
            type: 'JSExpression',
            value: nextValue,
          }
        }
        break
      default:
    }
    this.setState({
      type: nextRealType as ParamValueType,
      value: nextValue,
    })
    if (nextRealType === 'json') {
      this.props.onChange?.({
        type: 'JSExpression',
        value: nextValue,
      })
      return
    }
    this.props.onChange?.(nextValue)
  }

  renderTypeSwitch = () => {
    const handleSwitch = () => {
      this.handleTypeChange()
    }
    const handleSwitchTo = (type: string) => {
      this.handleTypeChange(type)
    }
    return (
      <Space.Compact
        className={generateClassName('universal-value-typeswitch')}
      >
        <Button size="small" icon={<SwapOutlined />} onClick={handleSwitch} />
        <Dropdown
          menu={{
            items: this.props.types.map((item) => ({
              key: item,
              label: TYPE_LABEL_MAP[item],
            })),
            onClick: ({ key }) => handleSwitchTo(key),
          }}
        >
          <Button size="small" icon={<DownOutlined />} />
        </Dropdown>
      </Space.Compact>
    )
  }

  renderTypeSelect = () => {
    const { type } = this.state
    const { types } = this.props

    if (_isArray(types) && types.length > 1) {
      return (
        <Select
          className="param-value-type"
          options={types.map((item) => ({
            label: TYPE_LABEL_MAP[item],
            value: item,
          }))}
          value={type}
          onChange={this.handleTypeChange}
        />
      )
    }
    // if (_isArray(types) && types.length > 1) {
    //   return (
    //     <RadioGroup
    //       className="param-value-type"
    //       shape="button"
    //       size="small"
    //       onChange={this.handleTypeChange}
    //       value={type}
    //     >
    //       {types.map((item) => (
    //         <Radio value={item}>TYPE_LABEL_MAP[item]</Radio>
    //       ))}
    //     </RadioGroup>
    //   );
    // }
    return null
  }

  render() {
    const { className, style } = this.props
    const { type, value } = this.state
    return (
      <div
        className={cn(generateClassName('universal-value'), className)}
        style={style}
      >
        {/* this.renderTypeSelect() */}
        {type === 'string' && (
          <Input
            className={generateClassName('universal-value-string')}
            onChange={(e) => this.handleChange(e.target.value)}
            value={value as string}
          />
        )}
        {type === 'boolean' && (
          <Switch
            className={generateClassName('universal-value-boolean')}
            onChange={this.handleChange}
            checked={value as boolean}
          />
        )}
        {type === 'number' && (
          <InputNumber
            className={generateClassName('universal-value-number')}
            onChange={this.handleChange}
            value={value as number}
          />
        )}
        {type === 'jsonstring' && (
          <span className={generateClassName('universal-value-jsonstring')}>
            <JSONComp onChange={this.handleChange} value={safeParse(value)} />
          </span>
        )}
        {type === 'json' && (
          <span className={generateClassName('universal-value-json')}>
            <JSONComp
              onChange={this.handleChange}
              value={value as Record<string, any>}
            />
          </span>
        )}
        {type === 'expression' && (
          <span className={generateClassName('universal-value-json')}>
            <EditorContext.Consumer>
              {({ setters }) => {
                const ExpressionSetter = setters?.getSetter('ExpressionSetter')
                  ?.component as React.ComponentType<any>
                if (!ExpressionSetter) return null
                return (
                  <ExpressionSetter
                    className={generateClassName('universal-value-expression')}
                    onChange={this.handleChange}
                    field={{
                      setters,
                    }}
                    value={value}
                  />
                )
              }}
            </EditorContext.Consumer>
          </span>
        )}
        {this.renderTypeSwitch()}
      </div>
    )
  }
}

export const ParamValue = ParamValueComp

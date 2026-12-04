import { CloseCircleFilled } from '@ant-design/icons'
import { Input, Popover } from 'antd'
import React, { PureComponent } from 'react'

import { elementIcons } from './element/icon'
import { intl } from './locale'
import { vantIcons } from './vant/icon'

import './element/icon.css'
import './vant/icon.css'

import './index.css'

/**
 * The icon sets of the component libraries. The value is what the library's
 * `icon` prop takes: the class name for Element UI, the name for Vant.
 */
const LIBRARIES = {
  element: { icons: elementIcons, className: (icon: string) => icon },
  vant: {
    icons: vantIcons,
    className: (icon: string) => `van-icon van-icon-${icon}`,
  },
}

interface IconSetterProps {
  value: string
  type: string
  defaultValue: string
  placeholder: string
  hasClear: boolean
  onChange: (icon: string) => undefined
  /** Icon set to choose from (`element` by default). */
  library?: keyof typeof LIBRARIES
}
interface SetterValueType {
  props?: {
    type?: string
  }
}

interface IconSetterState {
  setterValue: SetterValueType | string | null
}

/** `CIconSetter`: picks an icon of a component library (Element UI, Vant). */
export default class LibraryIconSetter extends PureComponent<
  IconSetterProps,
  IconSetterState
> {
  static defaultProps = {
    value: undefined,
    type: 'string',
    defaultValue: '',
    hasClear: true,
    placeholder: intl('SelectIcon'),
    onChange: () => undefined,
  }

  static getDerivedStateFromProps(
    nextProps: IconSetterProps,
    prevState: IconSetterState,
  ) {
    const { value, defaultValue } = nextProps

    if (prevState.setterValue == null) {
      if (value === undefined && defaultValue) {
        return {
          setterValue: defaultValue,
        }
      }
    }

    return {
      setterValue: value,
    }
  }

  state = {
    setterValue: null,
  }

  _onChange = (icon: string) => {
    const { onChange, type } = this.props
    if (type === 'string') {
      onChange(icon)
    } else if (type === 'node') {
      // @ts-expect-error
      onChange({
        componentName: 'Icon',
        props: {
          type: icon,
        },
      })
    }
  }

  onSelectIcon = (icon: string) => {
    this._onChange(icon)
  }

  render() {
    const { placeholder, hasClear, library } = this.props
    const { setterValue } = this.state
    const { icons, className } = LIBRARIES[library ?? 'element']
    const _value =
      typeof setterValue === 'object'
        ? (setterValue as unknown as SetterValueType)?.props?.type
        : setterValue

    const currentIcon = _value ? <i className={className(_value)} /> : null
    const clearIcon = hasClear && _value && (
      <CloseCircleFilled
        id="icon-clear"
        onClick={(e) => {
          e.preventDefault()
          e.stopPropagation()
          this.onSelectIcon('')
        }}
      />
    )

    const triggerNode = (
      <div>
        <Input
          placeholder={placeholder}
          prefix={currentIcon}
          value={_value}
          readOnly
          suffix={clearIcon || <span />}
        />
      </div>
    )

    return (
      <div className="lc-icon-setter">
        <Popover
          trigger="click"
          placement="left"
          classNames={{ root: 'lowcode-icon-setter-popup' }}
          content={
            <ul className="lowcode-icon-list">
              {icons.map((icon) => (
                <li key={icon} onClick={() => this.onSelectIcon(icon)}>
                  <i className={className(icon)}></i>
                </li>
              ))}
            </ul>
          }
        >
          {triggerNode}
        </Popover>
      </div>
    )
  }
}

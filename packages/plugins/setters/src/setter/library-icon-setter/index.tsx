import { CloseCircleFilled } from '@ant-design/icons'
import { Input, Popover } from 'antd'
import React, { PureComponent, useState } from 'react'

import { LIBRARIES } from './libraries'
import { intl } from './locale'
import type { IconForm } from './value'
import { readIcon, writeIcon } from './value'

import './index.css'

type Library = keyof typeof LIBRARIES

interface IconSetterProps extends IconForm {
  value?: unknown
  placeholder?: string
  hasClear?: boolean
  onChange?: (value: unknown) => void
  /** Removes the prop (given by the settings pane). */
  removeProp?: () => void
  /** Icon set to choose from (`element` by default). */
  library?: Library
}

function IconPicker({
  library,
  onSelect,
}: {
  library: Library
  onSelect: (icon: string) => void
}) {
  const [search, setSearch] = useState('')
  const { icons, draw } = LIBRARIES[library]
  const text = search.trim().toLowerCase()
  return (
    <>
      <Input
        allowClear
        placeholder={intl('SearchIcon')}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="lowcode-icon-list">
        {icons
          .filter((icon) => icon.toLowerCase().includes(text))
          .map((icon) => (
            <li key={icon} title={icon} onClick={() => onSelect(icon)}>
              {draw(icon)}
            </li>
          ))}
      </ul>
    </>
  )
}

/**
 * `CIconSetter`: picks an icon of a component library (Element UI, Element
 * Plus, Vant, Ant Design). A value of another form is shown as custom content
 * and kept until the user picks an icon or clears it.
 */
export default class LibraryIconSetter extends PureComponent<IconSetterProps> {
  static defaultProps = {
    hasClear: true,
    placeholder: intl('SelectIcon'),
    library: 'element' as Library,
  }

  onSelectIcon = (icon: string) => {
    const { onChange, value } = this.props
    onChange?.(writeIcon(icon, this.props, value))
  }

  onClear = () => {
    const { onChange, removeProp, component } = this.props
    if (!component) onChange?.('')
    else if (removeProp) removeProp()
    else onChange?.(undefined)
  }

  render() {
    const { value, placeholder, hasClear } = this.props
    const library = this.props.library!
    const icon = readIcon(value, this.props)
    const text = icon ?? intl('CustomContent')

    return (
      <div className="lc-icon-setter">
        <Popover
          trigger="click"
          placement="left"
          destroyOnHidden
          classNames={{ root: 'lowcode-icon-setter-popup' }}
          content={
            <IconPicker library={library} onSelect={this.onSelectIcon} />
          }
        >
          <div>
            <Input
              placeholder={placeholder}
              prefix={icon ? LIBRARIES[library].draw(icon) : null}
              value={text}
              readOnly
              suffix={
                hasClear && text ? (
                  <CloseCircleFilled
                    className="lc-icon-setter-clear"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      this.onClear()
                    }}
                  />
                ) : (
                  <span />
                )
              }
            />
          </div>
        </Popover>
      </div>
    )
  }
}

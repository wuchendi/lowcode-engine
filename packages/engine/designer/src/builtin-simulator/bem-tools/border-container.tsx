import {
  computed,
  globalLocale,
  makeObservable,
  observer,
  Title,
} from '@cdlab996/lowcode-editor-core'
import type {
  IPublicTypeI18nData,
  IPublicTypeTitleContent,
} from '@cdlab996/lowcode-types'
import { isI18nData } from '@cdlab996/lowcode-utils'
import classNames from 'classnames'
import type { ReactElement } from 'react'
import { Component, Fragment, PureComponent } from 'react'
import type { BuiltinSimulatorHost } from '../../builtin-simulator/host'
import type { DropLocation } from '../../designer'
import type { INode } from '../../document/node'
import { intl } from '../../locale'

export class BorderContainerInstance extends PureComponent<{
  title: IPublicTypeTitleContent
  rect: DOMRect | null
  scale: number
  scrollX: number
  scrollY: number
}> {
  render() {
    const { title, rect, scale, scrollX, scrollY } = this.props
    if (!rect) {
      return null
    }

    const style = {
      width: rect.width * scale,
      height: rect.height * scale,
      transform: `translate(${(scrollX + rect.left) * scale}px, ${(scrollY + rect.top) * scale}px)`,
    }

    const className = classNames('lc-borders lc-borders-detecting')

    return (
      <div className={className} style={style}>
        <Title title={title} className="lc-borders-title" />
      </div>
    )
  }
}

function getTitle(title: string | IPublicTypeI18nData | ReactElement) {
  if (typeof title === 'string') return title
  if (isI18nData(title)) {
    const locale = globalLocale.getLocale() || 'zh-CN'
    return intl('Drop into {title}', { title: title[locale] })
  }
  return ''
}

export class BorderContainer extends Component<
  {
    host: BuiltinSimulatorHost
  },
  {
    target?: INode
  }
> {
  constructor(props: {
    host: BuiltinSimulatorHost
  }) {
    super(props)
    makeObservable(this, {
      scale: computed,
      scrollX: computed,
      scrollY: computed,
    })
  }

  state = {} as any

  get scale() {
    return this.props.host.viewport.scale
  }

  get scrollX() {
    return this.props.host.viewport.scrollX
  }

  get scrollY() {
    return this.props.host.viewport.scrollY
  }

  componentDidMount() {
    const { host } = this.props

    host.designer.editor.eventBus.on(
      'designer.dropLocation.change',
      (loc: DropLocation) => {
        let { target } = this.state
        if (target === loc?.target) return
        this.setState({
          target: loc?.target,
        })
      },
    )
  }

  render() {
    const { host } = this.props
    const { target } = this.state
    if (target == undefined) {
      return null
    }
    const instances = host.getComponentInstances(target!)
    if (!instances || instances.length < 1) {
      return null
    }

    if (instances.length === 1) {
      return (
        <BorderContainerInstance
          key="line-h"
          title={getTitle(target.componentMeta.title)}
          scale={this.scale}
          scrollX={this.scrollX}
          scrollY={this.scrollY}
          rect={host.computeComponentInstanceRect(
            instances[0],
            target.componentMeta.rootSelector,
          )}
        />
      )
    }
    return (
      <Fragment>
        {instances.map((inst, i) => (
          <BorderContainerInstance
            key={`line-h-${i}`}
            title={getTitle(target.componentMeta.title)}
            scale={this.scale}
            scrollX={this.scrollX}
            scrollY={this.scrollY}
            rect={host.computeComponentInstanceRect(
              inst,
              target.componentMeta.rootSelector,
            )}
          />
        ))}
      </Fragment>
    )
  }
}
observer(BorderContainer)

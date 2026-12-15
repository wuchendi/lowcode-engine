import { Title } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { isDragNodeObject } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import type { ReactElement } from 'react'
import { Component } from 'react'
import type { INode } from '../../document'
import { isSimulatorHost } from '../../simulator'
import type { Designer } from '../designer'
import './ghost.css'
import type {
  IPublicModelDragObject,
  IPublicTypeI18nData,
  IPublicTypeNodeSchema,
} from '@cdlab996/lowcode-types'

type offBinding = () => any

export default class DragGhost extends Component<{ designer: Designer }> {
  private dispose: offBinding[] = []

  private readonly titles = shallowRef<
    (string | IPublicTypeI18nData | ReactElement)[] | null
  >(null)

  private readonly x = shallowRef(0)

  private readonly y = shallowRef(0)

  private readonly isAbsoluteLayoutContainer = shallowRef(false)

  private dragon = this.props.designer.dragon

  constructor(props: any) {
    super(props)
    this.dispose = [
      this.dragon.onDragstart((e) => {
        if (e.originalEvent.type.slice(0, 4) === 'drag') {
          return
        }
        this.titles.value = this.getTitles(e.dragObject!)
        this.x.value = e.globalX
        this.y.value = e.globalY
      }),
      this.dragon.onDrag((e) => {
        this.x.value = e.globalX
        this.y.value = e.globalY
        if (isSimulatorHost(e.sensor)) {
          const container = e.sensor.getDropContainer(e)
          if (
            container?.container.componentMeta.advanced
              .isAbsoluteLayoutContainer
          ) {
            this.isAbsoluteLayoutContainer.value = true
            return
          }
        }
        this.isAbsoluteLayoutContainer.value = false
      }),
      this.dragon.onDragend(() => {
        this.titles.value = null
        this.x.value = 0
        this.y.value = 0
      }),
    ]
  }

  getTitles(dragObject: IPublicModelDragObject) {
    if (isDragNodeObject<INode>(dragObject)) {
      return dragObject.nodes.map((node) => node!.title)
    }

    const dataList = (
      Array.isArray(dragObject.data) ? dragObject.data : [dragObject.data]
    ) as IPublicTypeNodeSchema[]

    return dataList.map(
      (item: IPublicTypeNodeSchema, i) =>
        this.props.designer.getComponentMeta(item.componentName).title,
    )
  }

  componentWillUnmount() {
    if (this.dispose) {
      this.dispose.forEach((off) => off())
    }
  }

  renderGhostGroup() {
    return this.titles.value?.map((title, i) => {
      const ghost = (
        <div className="lc-ghost" key={i}>
          <Title title={title} />
        </div>
      )
      return ghost
    })
  }

  render() {
    if (!this.titles.value || !this.titles.value.length) {
      return null
    }

    if (this.isAbsoluteLayoutContainer.value) {
      return null
    }

    return (
      <div
        className="lc-ghost-group"
        style={{
          left: this.x.value,
          top: this.y.value,
        }}
      >
        {this.renderGhostGroup()}
      </div>
    )
  }
}
observer(DragGhost)

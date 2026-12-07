import {
  makeObservable,
  observable,
  observableRef,
  observer,
  Title,
} from '@cdlab996/lowcode-editor-core'
import { isDragNodeObject } from '@cdlab996/lowcode-utils'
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

  private titles: (string | IPublicTypeI18nData | ReactElement)[] | null = null

  private x = 0

  private y = 0

  private isAbsoluteLayoutContainer = false

  private dragon = this.props.designer.dragon

  constructor(props: any) {
    super(props)
    makeObservable<this, 'titles' | 'x' | 'y' | 'isAbsoluteLayoutContainer'>(
      this,
      {
        titles: observableRef,
        x: observableRef,
        y: observableRef,
        isAbsoluteLayoutContainer: observable,
      },
    )
    this.dispose = [
      this.dragon.onDragstart((e) => {
        if (e.originalEvent.type.slice(0, 4) === 'drag') {
          return
        }
        this.titles = this.getTitles(e.dragObject!)
        this.x = e.globalX
        this.y = e.globalY
      }),
      this.dragon.onDrag((e) => {
        this.x = e.globalX
        this.y = e.globalY
        if (isSimulatorHost(e.sensor)) {
          const container = e.sensor.getDropContainer(e)
          if (
            container?.container.componentMeta.advanced
              .isAbsoluteLayoutContainer
          ) {
            this.isAbsoluteLayoutContainer = true
            return
          }
        }
        this.isAbsoluteLayoutContainer = false
      }),
      this.dragon.onDragend(() => {
        this.titles = null
        this.x = 0
        this.y = 0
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
    return this.titles?.map((title, i) => {
      const ghost = (
        <div className="lc-ghost" key={i}>
          <Title title={title} />
        </div>
      )
      return ghost
    })
  }

  render() {
    if (!this.titles || !this.titles.length) {
      return null
    }

    if (this.isAbsoluteLayoutContainer) {
      return null
    }

    return (
      <div
        className="lc-ghost-group"
        style={{
          left: this.x,
          top: this.y,
        }}
      >
        {this.renderGhostGroup()}
      </div>
    )
  }
}
observer(DragGhost)

import classNames from 'classnames'
import { Component } from 'react'
import { ProjectView } from '../project'
import type { DesignerProps, IDesigner } from './designer'
import BuiltinDragGhostComponent from './drag-ghost'
import './designer.css'

type IProps = Omit<DesignerProps, 'services' | 'shellModelFactory'> & {
  designer: IDesigner
}

export class DesignerView extends Component<IProps> {
  readonly designer: IDesigner

  constructor(props: IProps) {
    super(props)
    const { designer, ...designerProps } = props
    this.designer = designer
    designer.setProps(designerProps)
  }

  shouldComponentUpdate(nextProps: IProps) {
    this.designer.setProps(nextProps)
    const { props } = this
    if (
      nextProps.className !== props.className ||
      nextProps.style !== props.style ||
      nextProps.dragGhostComponent !== props.dragGhostComponent
    ) {
      return true
    }
    return false
  }

  componentDidMount() {
    const { onMount } = this.props
    if (onMount) {
      onMount(this.designer)
    }
    this.designer.postEvent('mount', this.designer)
  }

  render() {
    const { className, style, dragGhostComponent } = this.props
    const DragGhost = dragGhostComponent || BuiltinDragGhostComponent

    return (
      <div className={classNames('lc-designer', className)} style={style}>
        <DragGhost designer={this.designer} />
        <ProjectView designer={this.designer} />
      </div>
    )
  }
}

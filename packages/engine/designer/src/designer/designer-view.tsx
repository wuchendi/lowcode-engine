import { Component } from 'react'
import classNames from 'classnames'
import BuiltinDragGhostComponent from './drag-ghost'
import type { DesignerProps, IDesigner } from './designer'
import { Designer } from './designer'
import { ProjectView } from '../project'
import './designer.less'

// shellModelFactory is only needed when the view creates the designer
type IProps = Omit<DesignerProps, 'shellModelFactory'> & {
  shellModelFactory?: DesignerProps['shellModelFactory']
  designer?: IDesigner
}

export class DesignerView extends Component<IProps> {
  readonly designer: IDesigner
  readonly viewName: string | undefined

  constructor(props: IProps) {
    super(props)
    const { designer, ...designerProps } = props
    this.viewName = designer?.viewName
    if (designer) {
      this.designer = designer
      designer.setProps(designerProps as DesignerProps)
    } else {
      this.designer = new Designer(designerProps as DesignerProps)
    }
  }

  shouldComponentUpdate(nextProps: IProps) {
    this.designer.setProps(nextProps as DesignerProps)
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

  UNSAFE_componentWillMount() {
    this.designer.purge()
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

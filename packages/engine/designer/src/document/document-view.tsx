import { observer } from '@cdlab996/lowcode-editor-core'
import classNames from 'classnames'
import { Component } from 'react'
import { BuiltinSimulatorHostView } from '../builtin-simulator'
import type { IDocumentModel } from './document-model'

export class DocumentView extends Component<{ document: IDocumentModel }> {
  render() {
    const { document } = this.props
    // not a member of the document model, so always undefined
    const { simulatorProps } = document as IDocumentModel & {
      simulatorProps?: Record<string, unknown>
    }
    const Simulator =
      document.designer.simulatorComponent || BuiltinSimulatorHostView
    return (
      <div
        className={classNames('lc-document', {
          'lc-document-hidden': document.suspensed,
        })}
      >
        {/* 这一层将来做缩放用途 */}
        <div className="lc-simulator-shell">
          <Simulator {...simulatorProps} />
        </div>
        <DocumentInfoView document={document} />
      </div>
    )
  }
}
observer(DocumentView)

class DocumentInfoView extends Component<{ document: IDocumentModel }> {
  render() {
    return null
  }
}

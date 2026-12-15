import { createServices } from '@cdlab996/lowcode-engine-core'
import type { Container } from '@cdlab996/lowcode-shared'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { isPlainObject } from '@cdlab996/lowcode-utils'
import '../fixtures/window'
import { shellModelFactory } from '../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../src/designer/designer'
import { DocumentModel } from '../../src/document/document-model'
import type { Project } from '../../src/project/project'
import formSchema from '../fixtures/schema/form'

/**
 * Bug background:
 * Prop calls dispose on every setValue to rebuild its child props. Skipping dispose while the Node was
 * still initializing looked harmless, but it left variable values unconverted to the JSExpression shape.
 *
 * propsReducer can still change props in the Init / Upgrade stages, before the Node finishes initializing; without dispose the new Prop structure never takes effect.
 */

function upgradePropsReducer(props: any): any {
  if (!props || !isPlainObject(props)) {
    return props
  }

  if (props.type === 'variable') {
    return {
      type: 'JSExpression',
      value: props.variable,
      mock: props.value,
    }
  }
  const newProps: any = {}
  Object.keys(props).forEach((key) => {
    if (/^__slot__/.test(key) && props[key] === true) {
      return
    }
    newProps[key] = upgradePropsReducer(props[key])
  })
  return newProps
}

describe('Variable prop to JSExpression', () => {
  let services: Container
  let designer: Designer
  let project: Project
  let doc: DocumentModel

  it('a propsReducer turns a variable prop value into a JSExpression', () => {
    services = createServices()
    designer = new Designer({ services, shellModelFactory })
    designer.addPropsReducer(
      upgradePropsReducer,
      IPublicEnumTransformStage.Upgrade,
    )
    project = designer.project
    doc = new DocumentModel(project, formSchema)

    const form = doc.getNode('form')
    expect(form.getPropValue('dataSource')).toEqual({
      type: 'JSExpression',
      value: 'state.formData',
    })
  })
})

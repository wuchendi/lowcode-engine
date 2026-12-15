import type { Container } from '@cdlab996/lowcode-shared'
import '../../fixtures/window'
import { createServices } from '@cdlab996/lowcode-engine-core'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import { BemToolsManager } from '../../../src/builtin-simulator/bem-tools/manager'
import { Designer } from '../../../src/designer/designer'

describe('BemToolsManager', () => {
  let services: Container
  let designer: Designer
  // let project: Project;
  // let doc: DocumentModel;
  let manager: BemToolsManager

  beforeEach(() => {
    services = createServices()
    designer = new Designer({ services, shellModelFactory })
    // project = designer.project;
    // doc = new DocumentModel(project, formSchema);
    manager = new BemToolsManager(designer)
  })

  afterEach(() => {
    // project.unload();
    designer.dispose()
    services = null
    designer = null
    // project = null;
  })

  it('addBemTools / removeBemTools / getAllBemTools', () => {
    manager.addBemTools({
      name: 't1',
      item: (props: any) => {
        return <div />
      },
    })
    expect(manager.getAllBemTools().length).toBe(1)

    expect(() => {
      manager.addBemTools({
        name: 't1',
        item: (props: any) => {
          return <div />
        },
      })
    }).toThrow(/already exists/)

    manager.removeBemTools('t2')
    expect(manager.getAllBemTools().length).toBe(1)

    manager.removeBemTools('t1')
    expect(manager.getAllBemTools().length).toBe(0)
  })
})

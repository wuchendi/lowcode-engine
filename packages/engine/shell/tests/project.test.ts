import type { IProject } from '@cdlab996/lowcode-designer'
import type { IPublicModelDocumentModel } from '@cdlab996/lowcode-types'
import { Project } from '../src/api/project'
import { documentSymbol } from '../src/symbols'

describe('Project.removeDocument', () => {
  it('removes the document through its own remove()', () => {
    const innerProject = { removeDocument: vi.fn() }
    const innerDocument = { remove: vi.fn() }
    const project = new Project(innerProject as unknown as IProject, true)

    project.removeDocument({
      [documentSymbol]: innerDocument,
    } as unknown as IPublicModelDocumentModel)

    expect(innerDocument.remove).toHaveBeenCalledTimes(1)
    expect(innerProject.removeDocument).not.toHaveBeenCalled()
  })
})

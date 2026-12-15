import {
  createDesigner,
  createPageSchema,
  settleHistory,
} from './fixtures/setup'

describe('contract: document events', () => {
  it('fire for the nodes of the document only', async () => {
    vi.useFakeTimers()
    const { designer, project } = createDesigner()
    const a = project.open(createPageSchema())!
    const b = project.open({ ...createPageSchema(), fileName: 'other' } as any)!
    await settleHistory()
    expect(b).not.toBe(a)

    const listen = (doc: any) => {
      const calls = { mount: 0, children: 0, visible: 0 }
      doc.onMountNode(() => calls.mount++)
      doc.onChangeNodeChildren(() => calls.children++)
      doc.onChangeNodeVisible(() => calls.visible++)
      return calls
    }
    const callsA = listen(a)
    const callsB = listen(b)
    const node = b.insertNode(b.rootNode!, { componentName: 'Div' })!
    node.setVisible(false)

    expect(callsA).toEqual({ mount: 0, children: 0, visible: 0 })
    for (const count of Object.values(callsB)) expect(count).toBeGreaterThan(0)

    project.unload()
    designer.dispose()
    vi.useRealTimers()
  })
})

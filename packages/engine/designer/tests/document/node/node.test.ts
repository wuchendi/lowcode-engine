// @ts-nocheck
import '../../fixtures/window'
import {
  Editor,
  globalContext,
  Setters as InnerSetters,
} from '@cdlab996/lowcode-editor-core'
import { isNode } from '@cdlab996/lowcode-utils'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../../src/designer/designer'
import { DocumentModel } from '../../../src/document/document-model'
import {
  comparePosition,
  contains,
  isRootNode,
  Node,
  PositionNO,
} from '../../../src/document/node/node'
import type { Project } from '../../../src/project/project'
import btnMetadata from '../../fixtures/component-metadata/button'
import divMetadata from '../../fixtures/component-metadata/div'
import formMetadata from '../../fixtures/component-metadata/form'
import formSchema from '../../fixtures/schema/form'

describe('Node methods', () => {
  let editor: Editor
  let designer: Designer
  let project: Project
  let doc: DocumentModel

  beforeEach(() => {
    editor = new Editor()
    designer = new Designer({ editor, shellModelFactory })
    project = designer.project
    doc = new DocumentModel(project, formSchema)
    editor.set('setters', new InnerSetters())
    !globalContext.has(Editor) && globalContext.register(editor, Editor)
  })

  afterEach(() => {
    project.unload()
    designer.purge()
    editor = null
    designer = null
    project = null
  })

  // Case 1: When children is null
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const result = node.initialChildren(null)
    expect(result).toEqual([])
  })

  // Case 2: When children is undefined
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const result = node.initialChildren(undefined)
    expect(result).toEqual([])
  })

  // Case 3: When children is array
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const childrenArray = [
      { id: 1, name: 'Child 1' },
      { id: 2, name: 'Child 2' },
    ]
    const result = node.initialChildren(childrenArray)
    expect(result).toEqual(childrenArray)
  })

  // Case 4: When children is not null and not an array
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const childObject = { id: 1, name: 'Child 1' }
    const result = node.initialChildren(childObject)
    expect(result).toEqual([childObject])
  })

  // Case 5: When children 0
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const childObject = 0
    const result = node.initialChildren(childObject)
    expect(result).toEqual([0])
  })

  // Case 6: When children false
  test('initialChildren returns result of initialChildren function when children is null ', () => {
    const node = new Node(doc, { componentName: 'Button', props: { a: 1 } })
    const childObject = false
    const result = node.initialChildren(childObject)
    expect(result).toEqual([false])
  })

  it('condition group', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const secondBtn = doc.getNode('node_k1ow3cbp')!
    expect(firstBtn.conditionGroup).toBeNull()

    firstBtn.setConditionGroup('grp')
    const group = firstBtn.conditionGroup
    expect(group?.name).toBe('grp')
    expect(firstBtn.getExtraProp('conditionGroup', false)?.getValue()).toBe(
      'grp',
    )

    // a sibling joining by name reuses the existing group
    secondBtn.setConditionGroup('grp')
    expect(secondBtn.conditionGroup).toBe(group)
    expect(group?.children).toEqual([firstBtn, secondBtn])

    expect(firstBtn.isConditionalVisible()).toBe(true)
    expect(secondBtn.isConditionalVisible()).toBe(false)
    secondBtn.setConditionalVisible()
    expect(firstBtn.isConditionalVisible()).toBe(false)
    expect(secondBtn.isConditionalVisible()).toBe(true)

    firstBtn.setConditionGroup(null)
    expect(firstBtn.conditionGroup).toBeNull()
    expect(firstBtn.isConditionalVisible()).toBeUndefined()
    expect(group?.children).toEqual([secondBtn])
    expect(secondBtn.isConditionalVisible()).toBe(true)
  })

  it('getExtraProp / setExtraProp', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    expect(firstBtn.getExtraProp('non-existing', false)).toBeNull()

    firstBtn.setExtraProp('xxx', '1111')
    expect(firstBtn.getExtraProp('xxx', false).getValue()).toBe('1111')
  })

  it('import(leaf)', () => {
    const form = doc.getNode('node_k1ow3cbo')
    form.insert({ componentName: 'Leaf', children: '111' })

    const leaf = form.getChildren().get(2)
    expect(leaf.getPropValue('children')).toBe('111')

    leaf.import({ componentName: 'Leaf', children: '222' })
    expect(leaf.getPropValue('children')).toBe('222')

    leaf.import({
      componentName: 'Leaf',
      children: { type: 'JSExpression', value: 'state.x' },
    })
    expect(leaf.getPropValue('children')).toEqual({
      type: 'JSExpression',
      value: 'state.x',
    })
  })

  it('hasCondition', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    firstBtn.getExtraProp('condition')?.setValue(undefined)
    expect(firstBtn.hasCondition()).toBeFalsy()

    firstBtn.getExtraProp('condition')?.setValue(null)
    expect(firstBtn.hasCondition()).toBeFalsy()

    firstBtn.getExtraProp('condition')?.setValue(true)
    expect(firstBtn.hasCondition()).toBeFalsy()

    firstBtn.getExtraProp('condition')?.setValue('')
    expect(firstBtn.hasCondition()).toBeFalsy()

    firstBtn.getExtraProp('condition')?.setValue(1)
    expect(firstBtn.hasCondition()).toBeTruthy()

    firstBtn.getExtraProp('condition')?.setValue(false)
    expect(firstBtn.hasCondition()).toBeTruthy()
  })

  it('hasLoop', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    expect(firstBtn.hasLoop()).toBeFalsy()

    // Must use add, because hasLoop skips the stash
    firstBtn.props.add([1, 2], '___loop___')
    expect(firstBtn.hasLoop()).toBeTruthy()

    firstBtn
      .getExtraProp('loop')
      ?.setValue({ type: 'JSExpression', value: 'state.a' })
    expect(firstBtn.hasLoop()).toBeTruthy()

    firstBtn.getExtraProp('loop')?.setValue(1)
    expect(firstBtn.hasLoop()).toBeFalsy()
  })

  it('removeChild / replaceWith / replaceChild', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const form = doc.getNode('node_k1ow3cbo')

    // Ineligible nodes return early
    expect(
      firstBtn.replaceChild(form, { componentName: 'Button', props: { x: 1 } }),
    ).toBe(form)

    firstBtn.select()
    firstBtn.parent?.replaceChild(firstBtn, {
      componentName: 'Button',
      props: { x: 1 },
    })

    expect(firstBtn.parent?.getChildren()?.size).toBe(2)
    expect(firstBtn.parent?.getChildren()?.get(0)?.getPropValue('x')).toBe(1)

    const secondBtn = doc.getNode('node_k1ow3cbp')!
    secondBtn.replaceWith({ componentName: 'Button', props: { y: 1 } })
    expect(firstBtn.parent?.getChildren()?.size).toBe(2)
    expect(firstBtn.parent?.getChildren()?.get(1)?.getPropValue('y')).toBe(1)
  })

  it('schema', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const schema = firstBtn.schema
    schema.props.size = 'large'
    firstBtn.schema = schema

    expect(firstBtn.getPropValue('size')).toBe('large')
  })

  describe('insertion methods', () => {
    it('insertBefore / onChildrenChange', () => {
      const firstBtn = doc.getNode('node_k1ow3cbn')!
      const secondBtn = doc.getNode('node_k1ow3cbp')!
      const btnParent = firstBtn.parent!
      const mockFn = vi.fn()
      const off = btnParent.onChildrenChange(mockFn)

      // Node instance
      btnParent.insertBefore(
        new Node(doc, { componentName: 'Button', props: { a: 1 } }),
        firstBtn,
      )
      expect(btnParent.children.get(0)?.getProps().export().props).toEqual({
        a: 1,
      })
      expect(mockFn).toHaveBeenCalledTimes(1)

      // TODO: not supported yet
      // // NodeSchema
      // btnParent.insertBefore({ componentName: 'Button', props: { b: 1 } }, firstBtn);
      // expect(btnParent.children.get(0)?.getProps().export().props).toEqual({ b: 1 });
      // expect(mockFn).toHaveBeenCalledTimes(2);

      // // getComponentName
      // btnParent.insertBefore({ getComponentName: () => 'Button', props: { c: 1 } }, firstBtn);
      // expect(btnParent.children.get(0)?.getProps().export().props).toEqual({ c: 1 });
      // expect(mockFn).toHaveBeenCalledTimes(3);
    })

    it('insertAfter / onChildrenChange', () => {
      const firstBtn = doc.getNode('node_k1ow3cbn')!
      const secondBtn = doc.getNode('node_k1ow3cbp')!
      const btnParent = firstBtn.parent!
      const mockFn = vi.fn()
      const off = btnParent.onChildrenChange(mockFn)

      // Node instance
      btnParent.insertAfter(
        new Node(doc, { componentName: 'Button', props: { a: 1 } }),
        firstBtn,
      )
      expect(btnParent.children.get(1)?.getProps().export().props).toEqual({
        a: 1,
      })
      expect(mockFn).toHaveBeenCalledTimes(1)

      // NodeSchema
      btnParent.insertAfter(
        { componentName: 'Button', props: { b: 1 } },
        firstBtn,
      )
      expect(btnParent.children.get(1)?.getProps().export().props).toEqual({
        b: 1,
      })
      expect(mockFn).toHaveBeenCalledTimes(2)

      // getComponentName
      btnParent.insertAfter({ getComponentName: () => 'Button' }, firstBtn)
      expect(btnParent.children.get(1)?.getProps().export().props).toEqual({})
      expect(mockFn).toHaveBeenCalledTimes(3)
    })
  })

  it('setVisible / getVisible / onVisibleChange', () => {
    const mockFn = vi.fn()
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const off = firstBtn.onVisibleChange(mockFn)
    firstBtn.setVisible(true)
    expect(firstBtn.getVisible()).toBeTruthy()
    expect(mockFn).toHaveBeenCalledTimes(1)
    expect(mockFn).toHaveBeenCalledWith(true)

    firstBtn.setVisible(false)

    expect(firstBtn.getVisible()).toBeFalsy()
    expect(mockFn).toHaveBeenCalledTimes(2)
    expect(mockFn).toHaveBeenCalledWith(false)

    off()
    mockFn.mockClear()
    firstBtn.setVisible(true)
    expect(mockFn).not.toHaveBeenCalled()
  })

  it('RGL / getRGL', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    firstBtn.isRGLContainer = true
    expect(firstBtn.isRGLContainer).toBeTruthy()

    const rgl = firstBtn.getRGL()
    expect(rgl.isContainerNode).toBeFalsy()
    expect(rgl.isEmptyNode).toBeTruthy()
    expect(rgl.isRGLContainerNode).toBeTruthy()
    expect(rgl.isRGLNode).toBeFalsy()
    expect(rgl.isRGL).toBeTruthy()
  })

  it('onPropChange', () => {
    const mockFn = vi.fn()
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const off = firstBtn.onPropChange(mockFn)

    firstBtn.setPropValue('x', 1)
    expect(mockFn).toHaveBeenCalledTimes(1)
    firstBtn.setPropValue('x', 2)
    expect(mockFn).toHaveBeenCalledTimes(2)

    off()
    mockFn.mockClear()
    firstBtn.setPropValue('x', 3)
    expect(mockFn).not.toHaveBeenCalled()
  })

  it('addSlot / unlinkSlot / removeSlot', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const createSlot = (name: string) => {
      const slot = doc.createNode({ componentName: 'Slot' })
      slot.setExtraProp('name', name)
      return slot
    }
    expect(firstBtn.hasSlots()).toBeFalsy()

    const slot1 = createSlot('header')
    firstBtn.addSlot(slot1)
    expect(firstBtn.slots).toEqual([slot1])
    expect(firstBtn.hasSlots()).toBeTruthy()
    expect(slot1.parent).toBe(firstBtn)

    // a slot with the same name replaces the existing one
    const slot2 = createSlot('header')
    firstBtn.addSlot(slot2)
    expect(firstBtn.slots).toEqual([slot2])

    const slot3 = createSlot('footer')
    firstBtn.addSlot(slot3)
    expect(firstBtn.slots).toEqual([slot2, slot3])

    firstBtn.unlinkSlot(slot2)
    expect(firstBtn.slots).toEqual([slot3])
    expect(firstBtn.unlinkSlot(slot2)).toBe(false)

    expect(firstBtn.removeSlot(slot3)).toBe(true)
    expect(firstBtn.slots).toEqual([])
    expect(firstBtn.hasSlots()).toBeFalsy()
    expect(firstBtn.removeSlot(slot3)).toBe(false)
  })

  it('setProps', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const secondBtn = doc.getNode('node_k1ow3cbp')!

    firstBtn.setProps(secondBtn.getProps())
    expect(firstBtn.getProps()).toBe(secondBtn.getProps())
  })

  it('isValidComponent', () => {
    designer.createComponentMeta(divMetadata)
    expect(doc.getNode('node_k1ow3cbo')?.isValidComponent()).toBeTruthy()
    expect(doc.getNode('form')?.isValidComponent()).toBeFalsy()
  })

  it('title', () => {
    designer.createComponentMeta(btnMetadata)
    const btn = doc.getNode('node_k1ow3cbn')
    // title from componentMeta
    expect(btn.title).toEqual({
      type: 'i18n',
      'zh-CN': '按钮',
      'en-US': 'Button',
    })
    // value from extraProp
    btn.setExtraProp('title', 'hello button')
    expect(btn.title).toBe('hello button')

    // btn.props.deleteKey('___title___');
    // title from the key the componentMeta descriptor points to
    // btn.setPropValue('xTitle', 'title from descriptor')
    // expect(btn.title).toBe('title from descriptor');
  })

  it('isEmpty / getIndex / getIcon', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    // expect(firstBtn.children).toBeNull();
    expect(firstBtn.isEmpty()).toBeTruthy()
    expect(firstBtn.index).toBe(0)
    expect(firstBtn.getIndex()).toBe(0)
    expect(firstBtn.getIcon()).toHaveProperty('$$typeof')
    expect(doc.getNode('page')!.index).toBe(-1)
  })

  it('schema / toData / export', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    expect(firstBtn.toData().componentName).toBe('Button')
  })

  it('internalSetParent / internalSetWillPurge', () => {
    const firstChild = doc.rootNode?.getChildren()?.get(0)
    firstChild?.internalSetParent(doc.rootNode)

    const firstBtn = doc.getNode('node_k1ow3cbn')!
    firstBtn.internalSetWillPurge()
    // expect(firstBtn.parent).();

    expect(firstBtn.hasSlots()).toBeFalsy()
  })

  it('prevSibling / nextSibling', () => {
    // no parent
    const page = doc.getNode('page')
    expect(page?.nextSibling).toBeNull()
    expect(page?.prevSibling).toBeNull()

    // normal
    const firstBtn = doc.getNode('node_k1ow3cbn')
    const secondBtn = doc.getNode('node_k1ow3cbp')
    expect(firstBtn?.nextSibling).toBe(secondBtn)
    expect(secondBtn?.prevSibling).toBe(firstBtn)
    expect(secondBtn?.nextSibling).toBeNull()

    // index < 0
    firstBtn?.parent?.removeChild(firstBtn)
    expect(firstBtn?.nextSibling).toBeNull()
    expect(firstBtn?.prevSibling).toBeNull()
  })

  it('toString', () => {
    expect(doc.rootNode.toString()).toBe('page')
  })

  it('lock', () => {
    const form = doc.getNode('node_k1ow3cbo')
    expect(form.isLocked).toBeFalsy()
    form.lock(true)
    expect(form.isLocked).toBeTruthy()
    form.lock(false)
    expect(form.isLocked).toBeFalsy()
    form.lock()
    expect(form.isLocked).toBeTruthy()
  })

  it('didDropIn / didDropOut', () => {
    const form = doc.getNode('node_k1ow3cbo')
    designer.createComponentMeta(divMetadata)
    designer.createComponentMeta(formMetadata)
    const callbacks = form.componentMeta.advanced.callbacks
    const fn1 = (callbacks.onNodeAdd = vi.fn())
    const fn2 = (callbacks.onNodeRemove = vi.fn())
    const textField = doc.getNode('node_k1ow3cc9')
    form.didDropIn(textField)
    expect(fn1).toHaveBeenCalledWith(
      textField.internalToShellNode(),
      form.internalToShellNode(),
    )

    form.didDropOut(textField)
    expect(fn2).toHaveBeenCalledWith(
      textField.internalToShellNode(),
      form.internalToShellNode(),
    )
  })

  it('hover', () => {
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    firstBtn.hover(true)
    expect(doc.designer.detecting.current).toBe(firstBtn)
    firstBtn.hover(false)
    expect(doc.designer.detecting.current).toBeNull()
    firstBtn.hover()
    expect(doc.designer.detecting.current).toBe(firstBtn)
  })

  it('getRect', () => {
    const root = doc.rootNode!
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    expect(root.getRect()).toBeNull()
    expect(firstBtn.getRect()).toBeNull()

    doc.project.mountSimulator({
      computeRect: () => ({ x: 2, y: 2 }),
      viewport: {
        contentBounds: { x: 1, y: 1 },
      },
    })

    expect(root.getRect()).toEqual({ x: 1, y: 1 })
    expect(firstBtn.getRect()).toEqual({ x: 2, y: 2 })
  })

  it('isRootNode / isRoot / isNode', () => {
    expect(isRootNode(doc.rootNode)).toBeTruthy()
    expect(isNode(doc.rootNode)).toBeTruthy()
  })

  it('contains / comparePosition', () => {
    const page = doc.getNode('page')!
    const content = doc.getNode('node_k1ow3cbb')!
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    const secondBtn = doc.getNode('node_k1ow3cbp')!
    const firstCard = doc.getNode('node_k1ow3cbj')!
    expect(contains(firstBtn, firstBtn)).toBeTruthy()
    expect(contains(firstBtn, secondBtn)).toBeFalsy()
    expect(contains(firstBtn, page)).toBeFalsy()
    expect(contains(firstBtn, content)).toBeFalsy()
    expect(contains(firstCard, firstBtn)).toBeFalsy()

    expect(comparePosition(firstBtn, secondBtn)).toBe(PositionNO.BeforeOrAfter)
    expect(firstBtn.comparePosition(firstBtn)).toBe(PositionNO.TheSame)
    expect(comparePosition(firstBtn, firstBtn)).toBe(PositionNO.TheSame)
    expect(comparePosition(firstBtn, firstBtn.parent)).toBe(
      PositionNO.ContainedBy,
    )
    expect(comparePosition(firstBtn.parent, firstBtn)).toBe(PositionNO.Contains)
    expect(comparePosition(firstCard, firstBtn)).toBe(PositionNO.BeforeOrAfter)
    expect(comparePosition(firstBtn, firstCard)).toBe(PositionNO.BeforeOrAfter)
  })

  it('getZLevelTop', () => {
    // Page > RootContent > Form > Div > Button
    const firstBtn = doc.getNode('node_k1ow3cbn')!
    expect(firstBtn.zLevel).toBe(4)
    expect(firstBtn.getZLevelTop(4)).toBe(firstBtn)
    expect(firstBtn.getZLevelTop(3)).toBe(doc.getNode('node_k1ow3cbo'))
    expect(firstBtn.getZLevelTop(2)).toBe(doc.getNode('form'))
    expect(firstBtn.getZLevelTop(0)).toBe(doc.getNode('page'))
    expect(firstBtn.getZLevelTop(5)).toBeNull()
    expect(firstBtn.getZLevelTop(-1)).toBeNull()
  })

  it('propsData', () => {
    expect(new Node(doc, { componentName: 'Leaf' }).propsData).toBeNull()
    expect(new Node(doc, { componentName: 'Fragment' }).propsData).toBeNull()
  })
})

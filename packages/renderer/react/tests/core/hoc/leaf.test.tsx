import { render } from '@testing-library/react'
import { createElement } from 'react'
import '../utils/react-env-init'
import { leafWrapper } from '../../../src/core/hoc/leaf'
import { parseData } from '../../../src/core/utils'
import components from '../utils/components'
import Node from '../utils/node'

let rerenderCount = 0

const nodeMap = new Map()

const makeSnapshot = (component) => {
  expect(component.asFragment()).toMatchSnapshot()
}

/** The props of the last render of a spied component. */
const lastProps = (Comp: any) => Comp.mock.lastCall[0]

const baseRenderer: any = {
  __debug() {},
  __getComponentProps(schema: any) {
    return schema.props
  },
  __getSchemaChildrenVirtualDom(schema: any) {
    return schema.children
  },
  context: {
    engine: {
      createElement,
    },
  },
  props: {
    __host: {},
    getNode: (id) => nodeMap.get(id),
    __container: {
      rerender: () => {
        rerenderCount = 1 + rerenderCount
      },
      autoRepaintNode: true,
    },
    documentId: '01',
  },
  __parseData(data, scope) {
    return parseData(data, scope, {})
  },
}

// Spies on the wrapped components, to read the props they render with
let DivComp: any, TextComp: any
let Div: any,
  DivNode: any,
  Text: any,
  TextNode: any,
  component: any,
  textSchema: any,
  divSchema: any
let id = 0

beforeEach(() => {
  textSchema = {
    id: 'text' + id,
    props: {
      content: 'content',
    },
  }

  divSchema = {
    id: 'div' + id,
  }

  id++

  DivComp = vi.fn(components.Div)
  TextComp = vi.fn(components.Text)

  Div = leafWrapper(DivComp, {
    schema: divSchema,
    baseRenderer,
    componentInfo: {},
    scope: {},
  })

  DivNode = new Node(divSchema)
  TextNode = new Node(textSchema)

  nodeMap.set(divSchema.id, DivNode)
  nodeMap.set(textSchema.id, TextNode)

  Text = leafWrapper(TextComp, {
    schema: textSchema,
    baseRenderer,
    componentInfo: {},
    scope: {},
  })

  component = render(
    <Div _leaf={DivNode}>
      <Text _leaf={TextNode} content="content"></Text>
    </Div>,
  )
})

describe('onPropChange', () => {
  it('change textNode [key:content] props', () => {
    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)

    expect(component.container.textContent).toBe('new content')
  })

  it('change textNode [key:___condition___] props, hide textNode component', () => {
    // mock leaf?.export result
    TextNode.schema.condition = false
    TextNode.emitPropChange({
      key: '___condition___',
      newValue: false,
    } as any)

    makeSnapshot(component)
  })

  it('change textNode [key:___condition___] props, but not hidden component', () => {
    TextNode.schema.condition = true
    TextNode.emitPropChange({
      key: '___condition___',
      newValue: false,
    } as any)

    makeSnapshot(component)
  })

  it('change textNode [key:content], content in this.props but not in leaf.export result', () => {
    makeSnapshot(component)

    // biome-ignore lint/performance/noDelete: the prop must be absent
    delete TextNode.schema.props.content
    TextNode.emitPropChange(
      {
        key: 'content',
        newValue: null,
      } as any,
      true,
    )

    makeSnapshot(component)

    expect(lastProps(TextComp).content).toBeNull()
  })

  it('change textNode [key:___loop___], make rerender', () => {
    expect(
      leafWrapper(TextComp, {
        schema: textSchema,
        baseRenderer,
        componentInfo: {},
        scope: {},
      }),
    ).toEqual(Text)

    const nextRerenderCount = rerenderCount + 1

    TextNode.emitPropChange({
      key: '___loop___',
      newValue: 'new content',
    } as any)

    expect(rerenderCount).toBe(nextRerenderCount)
    expect(
      leafWrapper(TextComp, {
        schema: textSchema,
        baseRenderer,
        componentInfo: {},
        scope: {},
      }),
    ).not.toEqual(Text)
  })
})

describe('lifecycle', () => {
  it('props change and make componentWillReceiveProps', () => {
    makeSnapshot(component)

    // Without the __tag marker
    component.rerender(
      <Div _leaf={DivNode}>
        <Text _leaf={TextNode} content="content 123"></Text>
      </Div>,
    )

    makeSnapshot(component)

    // With the __tag marker
    component.rerender(
      <Div _leaf={DivNode}>
        <Text _leaf={TextNode} __tag="111" content="content 123"></Text>
      </Div>,
    )

    makeSnapshot(component)
  })

  it('leaf change and make componentWillReceiveProps', () => {
    const newTextNodeLeaf = new Node(textSchema)
    nodeMap.set(textSchema.id, newTextNodeLeaf)
    component.rerender(
      <Div _leaf={DivNode}>
        <Text
          componentId={textSchema.id}
          __tag="222"
          content="content 123"
        ></Text>
      </Div>,
    )

    newTextNodeLeaf.emitPropChange({
      key: 'content',
      newValue: 'content new leaf',
    })

    makeSnapshot(component)
  })

  it('a new __tag resets the state, so new props replace node changes', () => {
    TextNode.emitPropChange({
      key: 'content',
      newValue: 'from node',
    } as any)
    expect(component.container.textContent).toBe('from node')

    component.rerender(
      <Div _leaf={DivNode}>
        <Text _leaf={TextNode} __tag="333" content="from props"></Text>
      </Div>,
    )
    expect(component.container.textContent).toBe('from props')
  })
})

describe('mini unit render', () => {
  let miniRenderSchema: any, MiniRenderDiv: any, MiniRenderDivNode: any
  beforeEach(() => {
    miniRenderSchema = {
      id: 'miniDiv' + id,
    }

    MiniRenderDiv = leafWrapper(components.MiniRenderDiv as any, {
      schema: miniRenderSchema,
      baseRenderer,
      componentInfo: {},
      scope: {},
    })

    MiniRenderDivNode = new Node(miniRenderSchema, {
      componentMeta: {
        isMinimalRenderUnit: true,
      },
    })

    TextNode = new Node(textSchema, {
      parent: MiniRenderDivNode,
    })

    nodeMap.set(miniRenderSchema.id, MiniRenderDivNode)
    nodeMap.set(textSchema.id, TextNode)

    component = render(
      <MiniRenderDiv _leaf={MiniRenderDivNode}>
        <Text _leaf={TextNode} content="content"></Text>
      </MiniRenderDiv>,
    )
  })

  it('make text props change', () => {
    if (!MiniRenderDivNode.schema.props) {
      MiniRenderDivNode.schema.props = {}
    }
    MiniRenderDivNode.schema.props['newPropKey'] = 'newPropValue'

    makeSnapshot(component)

    const count = rerenderCount

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)

    // The minimal render unit re-renders from its node, without a container
    // rerender
    expect(rerenderCount).toBe(count)
    makeSnapshot(component)
  })

  it('dont render mini render component', () => {
    const TextNode = new Node(textSchema, {
      parent: new Node(
        {
          id: 'random',
        },
        {
          componentMeta: {
            isMinimalRenderUnit: true,
          },
        },
      ),
    })

    nodeMap.set(textSchema.id, TextNode)

    render(
      <div>
        <Text _leaf={TextNode} content="content"></Text>
      </div>,
    )

    const nextCount = rerenderCount + 1

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)

    expect(rerenderCount).toBe(nextCount)
  })

  it('leaf is a mock function', () => {
    const TextNode = new Node(textSchema, {
      parent: {
        isEmpty: () => false,
      },
    })

    render(
      <div>
        <Text _leaf={TextNode} content="content"></Text>
      </div>,
    )

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)
  })

  it('change component leaf isRoot is true', () => {
    const TextNode = new Node(textSchema, {
      isRoot: true,
      isRootNode: true,
    })

    nodeMap.set(textSchema.id, TextNode)

    const { container } = render(
      <Text _leaf={TextNode} content="content"></Text>,
    )
    const count = rerenderCount

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)

    // A single render unit re-renders itself
    expect(container.textContent).toBe('new content')
    expect(rerenderCount).toBe(count)
  })

  it('change component leaf parent isRoot is true', () => {
    // The nearest minimal render unit (the rendered MiniRenderDiv) wins over
    // the root node above it
    const TextNode = new Node(textSchema, {
      parent: new Node(
        {
          id: miniRenderSchema.id,
        },
        {
          componentMeta: {
            isMinimalRenderUnit: true,
          },
          parent: new Node(
            {
              id: 'rootId',
            },
            {
              isRoot: true,
              isRootNode: true,
            },
          ),
        },
      ),
    })

    nodeMap.set(textSchema.id, TextNode)

    render(<Text _leaf={TextNode} content="content"></Text>)
    expect(component.container.textContent).toBe('content')
    const count = rerenderCount

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content',
    } as any)

    // MiniRenderDiv re-rendered from its node (no children), no container
    // rerender
    expect(rerenderCount).toBe(count)
    expect(component.container.textContent).toBe('')
  })

  it('parent is a mock leaf', () => {
    const MiniRenderDivNode = {
      isMock: true,
    }

    const component = render(
      <MiniRenderDiv _leaf={MiniRenderDivNode}>
        <Text _leaf={TextNode} content="content"></Text>
      </MiniRenderDiv>,
    )

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'new content to mock',
    } as any)

    makeSnapshot(component)
  })

  it('props has new children', () => {
    MiniRenderDivNode.schema.props.children = ['children 01', 'children 02']

    TextNode.emitPropChange({
      key: 'content',
      newValue: 'props',
    })

    makeSnapshot(component)
  })

  it('leaf has a loop, render from parent', () => {
    MiniRenderDivNode = new Node(miniRenderSchema, {})

    TextNode = new Node(textSchema, {
      parent: MiniRenderDivNode,
      hasLoop: true,
    })

    nodeMap.set(textSchema.id, TextNode)
    nodeMap.set(miniRenderSchema.id, MiniRenderDivNode)

    component = render(
      <MiniRenderDiv _leaf={MiniRenderDivNode}>
        <Text _leaf={TextNode} content="content"></Text>
      </MiniRenderDiv>,
    )

    MiniRenderDivNode.schema.children = ['this is a new children']

    TextNode.emitPropChange({
      key: 'content',
      newValue: '1',
    })

    makeSnapshot(component)
  })
})

describe('component cache', () => {
  it('get different component with same is and different doc id', () => {
    const baseRenderer02 = {
      ...baseRenderer,
      props: {
        ...baseRenderer.props,
        documentId: '02',
      },
    }
    const Div3 = leafWrapper(DivComp, {
      schema: divSchema,
      baseRenderer: baseRenderer02,
      componentInfo: {},
      scope: {},
    })

    expect(Div).not.toEqual(Div3)
  })

  it('get component again and get ths cache component', () => {
    const Div2 = leafWrapper(DivComp, {
      schema: divSchema,
      baseRenderer,
      componentInfo: {},
      scope: {},
    })

    expect(Div).toEqual(Div2)
  })
})

describe('onVisibleChange', () => {
  it('visible is false', () => {
    TextNode.emitVisibleChange(false)
    makeSnapshot(component)
  })

  it('visible is true', () => {
    TextNode.emitVisibleChange(true)
    makeSnapshot(component)
  })
})

describe('children', () => {
  it('this.props.children is array', () => {
    const component = render(
      <Div _leaf={DivNode}>
        <Text _leaf={TextNode} content="content"></Text>
        <Text _leaf={TextNode} content="content"></Text>
      </Div>,
    )

    makeSnapshot(component)
  })
})

describe('onChildrenChange', () => {
  it('children is array string', () => {
    DivNode.schema.children = [
      'onChildrenChange content 01',
      'onChildrenChange content 02',
    ]
    DivNode.emitChildrenChange()
    makeSnapshot(component)
  })

  it('children is 0', () => {
    DivNode.schema.children = 0
    DivNode.emitChildrenChange()
    expect(lastProps(DivComp).children).toEqual(0)
  })

  it('children is false', () => {
    DivNode.schema.children = false
    DivNode.emitChildrenChange()
    expect(lastProps(DivComp).children).toEqual(false)
  })

  it('children is []', () => {
    DivNode.schema.children = []
    DivNode.emitChildrenChange()
    expect(lastProps(DivComp).children).toEqual([])
  })

  it('children is null', () => {
    DivNode.schema.children = null
    DivNode.emitChildrenChange()
    expect(lastProps(DivComp).children).toEqual(null)
  })

  it('children is undefined', () => {
    DivNode.schema.children = undefined
    DivNode.emitChildrenChange()
    expect(lastProps(DivComp).children).toEqual(undefined)
  })
})

describe('not render leaf', () => {
  let miniRenderSchema: any, MiniRenderDiv: any, MiniRenderDivNode: any
  beforeEach(() => {
    miniRenderSchema = {
      id: 'miniDiv' + id,
    }

    MiniRenderDivNode = new Node(miniRenderSchema, {
      componentMeta: {
        isMinimalRenderUnit: true,
      },
    })

    nodeMap.set(miniRenderSchema.id, MiniRenderDivNode)

    MiniRenderDiv = leafWrapper(components.MiniRenderDiv as any, {
      schema: miniRenderSchema,
      baseRenderer,
      componentInfo: {},
      scope: {},
    })

    TextNode = new Node(textSchema, {
      parent: MiniRenderDivNode,
    })

    component = render(<Text _leaf={TextNode} content="content"></Text>)
  })

  it('onPropsChange', () => {
    const nextCount = rerenderCount + 1

    MiniRenderDivNode.emitPropChange({
      key: 'any',
      newValue: 'any',
    })

    expect(rerenderCount).toBe(nextCount)
  })

  it('onChildrenChange', () => {
    const nextCount = rerenderCount + 1

    MiniRenderDivNode.emitChildrenChange({
      key: 'any',
      newValue: 'any',
    })

    expect(rerenderCount).toBe(nextCount)
  })

  it('onVisibleChange', () => {
    const nextCount = rerenderCount + 1

    MiniRenderDivNode.emitVisibleChange(true)

    expect(rerenderCount).toBe(nextCount)
  })
})

describe('a prop without a value', () => {
  it('a cleared prop is undefined, a null stays null', () => {
    // biome-ignore lint/performance/noDelete: the prop must be absent
    delete TextNode.schema.props.content
    TextNode.emitPropChange({ key: 'content', newValue: undefined } as any)
    expect(lastProps(TextComp).content).toBeUndefined()

    TextNode.schema.props = { content: null }
    TextNode.emitPropChange({ key: 'content', newValue: null } as any)
    expect(lastProps(TextComp).content).toBeNull()
  })

  it('a cleared children prop shows the node children', () => {
    DivNode.schema.props = { children: 'prop' }
    DivNode.schema.children = ['node']
    DivNode.emitPropChange({ key: 'children', newValue: 'prop' } as any)
    expect(component.container.textContent).toBe('prop')

    DivNode.schema.props = { children: null }
    DivNode.emitPropChange({ key: 'children', newValue: null } as any)
    expect(component.container.textContent).toBe('node')

    DivNode.schema.props = { children: 'prop' }
    DivNode.emitPropChange({ key: 'children', newValue: 'prop' } as any)
    DivNode.schema.props = {}
    DivNode.emitPropChange({ key: 'children', newValue: undefined } as any)
    expect(component.container.textContent).toBe('node')
  })

  it('a null condition is none', () => {
    TextNode.schema.condition = null
    TextNode.emitPropChange({ key: '___condition___', newValue: null } as any)
    expect(component.container.textContent).toBe('content')
  })
})

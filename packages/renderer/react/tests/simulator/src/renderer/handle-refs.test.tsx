import { act, cleanup, render } from '@testing-library/react'
import type { ReactNode, Ref } from 'react'
import {
  Children,
  Component,
  cloneElement,
  useImperativeHandle,
  useState,
} from 'react'
import { createPortal } from 'react-dom'
import rendererContainer from '../../../../src/simulator/renderer'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import host from '../../utils/host'

type Props = { ref?: Ref<any>; children?: ReactNode; className?: string }

/** Its ref has methods only, as antd's Rate, Slider, Menu and Affix. */
function Handle({ ref, children, className = 'handle' }: Props) {
  useImperativeHandle(ref, () => ({ focus() {} }))
  return (
    <div className={className}>
      <span className="part">part</span>
      {children}
    </div>
  )
}

/** Renders beside its element, elsewhere in the document. */
const WithPopup = ({ ref }: Props) => {
  useImperativeHandle(ref, () => ({ focus() {} }))
  return (
    <>
      {createPortal(<div className="popup" />, document.body)}
      <div className="trigger" />
    </>
  )
}

/** Renders nothing but elsewhere in the document. */
const Dialog = ({ ref, children }: Props) => {
  useImperativeHandle(ref, () => ({ focus() {} }))
  return createPortal(<div className="dialog">{children}</div>, document.body)
}

/** Passes its ref to its child beside the child's, as antd's Tooltip. */
const Passing = ({ ref, children }: Props) => {
  const child = Children.only(children) as any
  const own = child.props.ref
  return cloneElement(child, {
    ref: (element: any) => {
      own(element)
      ;(ref as any)(element)
    },
  })
}

/** Renders its children out of their props, as antd's Splitter. */
const Reading = ({ children }: Props) =>
  Children.map(children, (child: any) => (
    <div className="panel" ref={child.props.ref}>
      {child.props.children}
    </div>
  ))

let change: () => void
/** Changes its element by itself. */
const Changing = () => {
  const [tick, setTick] = useState(0)
  change = () => setTick(tick + 1)
  return <div key={tick} className={`tick-${tick}`} />
}

/** Renders its children, a class. */
class Plain extends Component<Props> {
  render() {
    return this.props.children
  }
}

let unmount: () => void

/** Each test has ids of its own: the renderer caches its nodes by id. */
function show(children: object[]) {
  host.mockSchema({ componentName: 'Page', id: 'page', props: {}, children })
  ;({ unmount } = render(
    <SimulatorRendererView rendererContainer={rendererContainer} />,
  ))
}

beforeEach(() => {
  vi.spyOn(rendererContainer, 'components', 'get').mockReturnValue({
    Handle,
    WithPopup,
    Dialog,
    Passing,
    Reading,
    Changing,
    Plain,
  } as any)
  host.project.documents[0].getNode = (id: string) => ({
    componentName: id,
    isContainer: () => false,
  })
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const instancesOf = (id: string) =>
  rendererContainer.documentInstances[0].instancesMap.get(id) ?? []
const elementsOf = (id: string) =>
  instancesOf(id).map((instance) => rendererContainer.findDOMNodes(instance))
const closest = (from: any, id?: string) =>
  rendererContainer.getClosestNodeInstance(from, id)
const $ = (selector: string) => document.querySelector(selector)!
const $$ = (selector: string) => [...document.querySelectorAll(selector)]

it('finds a node whose ref is a handle, and its elements', () => {
  show([{ componentName: 'Handle', id: 'handle' }])
  expect(elementsOf('handle')).toEqual([[$('.handle')]])
  for (const selector of ['.handle', '.part']) {
    const found = closest($(selector))
    expect(found).toMatchObject({ docId: '1', nodeId: 'handle' })
    expect(found?.instance).toBe(instancesOf('handle')[0])
  }
})

it('tells the instances of a loop apart', () => {
  show([
    {
      componentName: 'Handle',
      id: 'loop',
      props: { className: 'loop' },
      loop: [1, 2],
      children: [{ componentName: 'Handle', id: 'looped' }],
    },
  ])
  const loops = $$('.loop')
  expect(loops).toHaveLength(2)
  expect(elementsOf('loop')).toEqual(loops.map((element) => [element]))
  expect(elementsOf('looped')).toEqual($$('.handle').map((e) => [e]))
  loops.forEach((element, i) => {
    expect(closest(element)?.instance).toBe(instancesOf('loop')[i])
    expect(closest(element.querySelector('.handle'))?.instance).toBe(
      instancesOf('looped')[i],
    )
  })
})

it('finds the closest instance of a given node', () => {
  show([
    {
      componentName: 'Plain',
      id: 'outer',
      loop: [1, 2],
      children: [
        {
          componentName: 'div',
          id: 'middle',
          children: [{ componentName: 'p', id: 'inner', children: 'x' }],
        },
      ],
    },
  ])
  const inner = $$('p')
  expect(inner).toHaveLength(2)
  inner.forEach((element, i) => {
    for (const from of [element, instancesOf('inner')[i]]) {
      expect(closest(from)?.nodeId).toBe('inner')
      for (const id of ['middle', 'outer']) {
        expect(closest(from, id)?.nodeId).toBe(id)
        expect(closest(from, id)?.instance).toBe(instancesOf(id)[i])
      }
      expect(closest(from, 'page')?.nodeId).toBe('page')
      expect(closest(from, 'missing')).toBeNull()
    }
  })
})

it('leaves a popup out of the elements of a node', () => {
  show([{ componentName: 'WithPopup', id: 'with-popup' }])
  expect(elementsOf('with-popup')).toEqual([[$('.trigger')]])
  expect(closest($('.popup'))?.nodeId).toBe('with-popup')
})

it('takes the elements of a dialog', () => {
  show([
    {
      componentName: 'Dialog',
      id: 'dialog',
      children: [{ componentName: 'Handle', id: 'content' }],
    },
  ])
  expect(elementsOf('dialog')).toEqual([[$('.dialog')]])
  expect(closest($('.dialog'))?.nodeId).toBe('dialog')
  expect(closest($('.part'))?.nodeId).toBe('content')
  expect(closest($('.part'), 'dialog')?.instance).toBe(instancesOf('dialog')[0])
})

it('leaves its element to the child given the ref', () => {
  show([
    {
      componentName: 'Passing',
      id: 'passing',
      children: [{ componentName: 'p', id: 'passed', children: 'x' }],
    },
  ])
  expect(closest($('p'))?.nodeId).toBe('passed')
  expect(elementsOf('passed')).toEqual([[$('p')]])
  expect(elementsOf('passing')).toEqual([[$('p')]])
})

it('finds a node its parent renders out of its props', () => {
  show([
    {
      componentName: 'Reading',
      id: 'reading',
      children: [
        {
          componentName: 'Handle',
          id: 'read',
          children: [{ componentName: 'p', id: 'in-read', children: 'x' }],
        },
        { componentName: 'Handle', id: 'read-too', children: 'x' },
      ],
    },
  ])
  const panels = $$('.panel')
  expect(elementsOf('read')).toEqual([[panels[0]]])
  expect(elementsOf('read-too')).toEqual([[panels[1]]])
  expect(closest(panels[0])?.nodeId).toBe('read')
  expect(closest(panels[1])?.nodeId).toBe('read-too')
  expect(closest($('p'))?.nodeId).toBe('in-read')
})

it('follows the elements of a component as they change', () => {
  show([{ componentName: 'Changing', id: 'changing' }])
  for (const tick of [0, 1, 2, 3]) {
    expect(elementsOf('changing')).toEqual([[$(`.tick-${tick}`)]])
    expect(closest($(`.tick-${tick}`))?.nodeId).toBe('changing')
    act(() => change())
  }
})

it('forgets a node as it unmounts', () => {
  const setInstance = vi.spyOn(host, 'setInstance')
  show([{ componentName: 'Handle', id: 'gone' }])
  const [instance] = instancesOf('gone')
  unmount()
  expect(instancesOf('gone')).toEqual([])
  expect(setInstance).toHaveBeenCalledWith('1', 'gone', [])
  expect(rendererContainer.findDOMNodes(instance)).toBeNull()
})

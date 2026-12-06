import { cleanup, render } from '@testing-library/react'
import type { ReactNode, Ref } from 'react'
import { Children, cloneElement, useImperativeHandle, useRef } from 'react'
import { createPortal } from 'react-dom'
import rendererContainer from '../../../../src/simulator/renderer'
import SimulatorRendererView from '../../../../src/simulator/renderer-view'
import host from '../../utils/host'

type Props = { ref?: Ref<any>; children?: ReactNode }

/** Its ref is a handle of an element inside its root, as antd's Radio. */
function Inner({ ref, children }: Props) {
  const holder = useRef<HTMLSpanElement>(null)
  useImperativeHandle(ref, () => ({ nativeElement: holder.current }))
  return (
    <label className="inner-root">
      <span>
        <span className="holder" ref={holder} />
      </span>
      <span className="text">{children}</span>
    </label>
  )
}

/** Its ref is inside what it renders elsewhere in the document. */
const Popup = ({ ref }: Props) => (
  <div className="trigger">
    {createPortal(
      <div className="popup-root">
        <span className="popup" ref={ref} />
      </div>,
      document.body,
    )}
  </div>
)

/** Passes its ref to its child, as antd's Tooltip. */
const Passing = ({ ref, children }: Props) => (
  <div className="passing">
    {cloneElement(Children.only(children) as any, { ref })}
  </div>
)

let container: HTMLElement

beforeEach(() => {
  vi.spyOn(rendererContainer, 'components', 'get').mockReturnValue({
    Inner,
    Popup,
    Passing,
  } as any)
  host.mockSchema({
    componentName: 'Page',
    id: 'page',
    props: {},
    children: [
      { componentName: 'Inner', id: 'a', props: {}, children: 'A' },
      { componentName: 'Inner', id: 'b', props: {}, children: 'B' },
      { componentName: 'Popup', id: 'popup', props: {} },
      {
        componentName: 'Passing',
        id: 'passing',
        props: {},
        children: [{ componentName: 'Inner', id: 'c', props: {} }],
      },
    ],
  })
  host.project.documents[0].getNode = (id: string) => ({
    componentName: id,
    isContainer: () => false,
  })
  container = render(
    <SimulatorRendererView rendererContainer={rendererContainer} />,
  ).container
})

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const instancesOf = (id: string) =>
  rendererContainer.documentInstances[0].instancesMap.get(id)

it('takes the root element of a component whose ref is inside it', () => {
  const roots = container.querySelectorAll('.inner-root')
  expect(roots).toHaveLength(3)
  expect(instancesOf('a')).toEqual([roots[0]])
  expect(instancesOf('b')).toEqual([roots[1]])
})

it('finds the node by any element of the component', () => {
  for (const selector of ['.inner-root', '.holder', '.text']) {
    const found = rendererContainer.getClosestNodeInstance(
      container.querySelector(selector) as any,
    )
    expect(found?.nodeId).toBe('a')
    expect(found?.instance).toBe(container.querySelector('.inner-root'))
  }
})

it('stays in the portal of the element', () => {
  expect(instancesOf('popup')).toEqual([document.querySelector('.popup-root')])
})

it('leaves a ref which is the element of a child node', () => {
  expect(instancesOf('passing')).toEqual([
    container.querySelector('.passing .holder'),
  ])
})

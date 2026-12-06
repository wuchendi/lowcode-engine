import { act, fireEvent, render } from '@testing-library/react'
import { useContext } from 'react'
import PopupService, {
  PopupContext,
  PopupPipe,
} from '../../src/components/popup'

const wait = () =>
  act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 30))
  })
const popups = () => document.querySelectorAll('.lc-ballon-popover').length

beforeAll(() => {
  globalThis.IS_REACT_ACT_ENVIRONMENT = true
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any
})

async function outsideClick() {
  await wait()
  fireEvent.mouseDown(document.body)
  await wait()
}

describe('settings popup', () => {
  it('does not inherit the options of the content shown before', async () => {
    const pipe = new PopupPipe()
    render(<PopupService popupPipe={pipe} />)
    const sticky = pipe.create({ canCloseByOutSideClick: false })
    sticky.send('sticky', 'Sticky')
    sticky.show(document.body)
    await wait()
    await outsideClick()
    expect(popups()).toBe(1)

    const plain = pipe.create({ width: 100 })
    plain.send('plain', 'Plain')
    plain.show(document.body)
    await wait()
    await outsideClick()
    expect(popups()).toBe(0)
  })

  it('new content does not reopen a closed popup', async () => {
    const pipe = new PopupPipe()
    render(<PopupService popupPipe={pipe} />)
    const content = pipe.create()
    content.send('1', 'Title')
    content.show(document.body)
    await wait()
    content.close()
    await wait()
    expect(popups()).toBe(0)
    content.send('2', 'Title')
    await wait()
    expect(popups()).toBe(0)
    content.show(document.body)
    await wait()
    expect(document.querySelector('.lc-ballon')!.textContent).toBe('2')
  })

  it('points at its target from outside the popup it is opened in', async () => {
    // `position: fixed` inside a popup is relative to the popup
    function Nested() {
      const inner = useContext(PopupContext)
      return (
        <button
          onClick={(e) => {
            const content = inner.create()
            content.send('inner', 'Inner')
            content.show(e.currentTarget)
          }}
        >
          open
        </button>
      )
    }
    const pipe = new PopupPipe()
    render(<PopupService popupPipe={pipe} />)
    const outer = pipe.create()
    outer.send(<Nested />, 'Outer')
    outer.show(document.body)
    await wait()
    fireEvent.click(document.querySelector('.lc-ballon button')!)
    await wait()
    expect(popups()).toBe(2)
    expect(document.querySelectorAll('.lc-popup-placeholder')).toHaveLength(2)
    expect(
      document.querySelectorAll('.lc-ballon .lc-popup-placeholder'),
    ).toHaveLength(0)
    // still one popup inside the other, for clicks outside of them
    fireEvent.mouseDown(document.querySelectorAll('.lc-ballon')[1]!)
    await wait()
    expect(popups()).toBe(2)
  })
})

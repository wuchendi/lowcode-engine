import rendererContainer from '../../../../src/simulator/renderer'

/** An element at `rect`. */
function element(
  rect: [number, number, number, number],
  ...content: Element[]
) {
  const el = document.createElement('div')
  el.append(...content)
  vi.spyOn(el, 'getBoundingClientRect').mockReturnValue(new DOMRect(...rect))
  return el
}
const rects = (el: Element) => rendererContainer.getClientRects(el)

it('gives the rect of an element', () => {
  const el = element([1, 2, 3, 4], element([0, 0, 100, 100]))
  expect(rects(el)).toEqual([new DOMRect(1, 2, 3, 4)])
})

it('gives the rects of the content of an element without a size', () => {
  const dialog = element([5, 5, 40, 30], element([0, 0, 100, 100]))
  const el = element(
    [0, 600, 800, 0],
    element([0, 0, 0, 0], dialog),
    element([0, 0, 800, 600]),
    element([0, 600, 800, 0]),
  )
  expect(rects(el)).toEqual([
    new DOMRect(5, 5, 40, 30),
    new DOMRect(0, 0, 800, 600),
  ])
})

it('gives the rect of an element with nothing to see', () => {
  const el = element([0, 600, 800, 0], element([0, 0, 0, 0]))
  expect(rects(el)).toEqual([new DOMRect(0, 600, 800, 0)])
})

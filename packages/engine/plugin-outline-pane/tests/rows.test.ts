import { contentLeft, nodeRow, rowOf, subtreeRect } from '../src/helper/rows'

/** Outline rows: [node id, level], laid out 20px apart. */
function render(rows: [string, number][]) {
  const shell = document.createElement('div')
  rows.forEach(([id, level], i) => {
    const row = document.createElement('div')
    row.className = 'ant-tree-treenode'
    const indent = document.createElement('span')
    indent.className = 'ant-tree-indent'
    for (let l = 0; l < level; l++) {
      const unit = document.createElement('span')
      unit.className = 'ant-tree-indent-unit'
      indent.append(unit)
    }
    const content = document.createElement('span')
    content.className = 'ant-tree-node-content-wrapper'
    content.innerHTML = `<span class="tree-node-title" data-id="${id}">${id}</span>`
    row.append(indent, content)
    row.getBoundingClientRect = () => new DOMRect(0, i * 20, 200, 20)
    content.getBoundingClientRect = () =>
      new DOMRect(level * 24, i * 20, 100, 20)
    shell.append(row)
  })
  return shell
}

const shell = render([
  ['root', 0],
  ['div', 1],
  ['text1', 2],
  ['text2', 2],
  ['card', 1],
  ['inner', 2],
])

describe('outline rows', () => {
  it('finds the row of a node or of a selector', () => {
    const row = nodeRow(shell, 'text1')!
    expect(row.classList.contains('ant-tree-treenode')).toBe(true)
    expect(row.textContent).toBe('text1')
    expect(rowOf(shell, '[data-id="card"]')).toBe(nodeRow(shell, 'card'))
    expect(nodeRow(shell, 'missing')).toBeNull()
  })

  it.each([
    ['a subtree', 'div', 20, 60],
    ['a leaf', 'text1', 40, 20],
    ['the last subtree', 'card', 80, 40],
    ['the whole tree', 'root', 0, 120],
  ])('spans the rows of %s', (_, id, top, height) => {
    const rect = subtreeRect(nodeRow(shell, id)!)
    expect([rect.left, rect.top, rect.width, rect.height]).toEqual([
      0,
      top,
      200,
      height,
    ])
  })

  it('stops a subtree at the first row that is not a tree row', () => {
    const local = render([
      ['div', 0],
      ['text1', 1],
    ])
    const other = document.createElement('div')
    local.insertBefore(other, local.lastChild)
    expect(subtreeRect(nodeRow(local, 'div')!).height).toBe(20)
  })

  it('starts the content after the indent', () => {
    expect(contentLeft(nodeRow(shell, 'text1')!)).toBe(48)
    const bare = document.createElement('div')
    bare.getBoundingClientRect = () => new DOMRect(7, 0, 10, 10)
    expect(contentLeft(bare)).toBe(7)
  })
})

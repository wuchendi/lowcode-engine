/**
 * The rendered DOM as a comparable string, the same for every framework:
 * attributes sorted, `style` as the browser reads it, adjacent texts merged,
 * empty texts and comments dropped.
 */
export function normalize(nodes: Iterable<Node>): string {
  let out = ''
  let text = ''
  const flush = () => {
    if (text) out += escape(text)
    text = ''
  }
  for (const node of nodes) {
    if (node.nodeType === 3) {
      text += node.textContent ?? ''
    } else if (node.nodeType === 1) {
      flush()
      out += element(node as Element)
    }
  }
  flush()
  return out
}

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function element(el: Element): string {
  const tag = el.tagName.toLowerCase()
  const attrs = [...el.attributes]
    .map(({ name, value }) => {
      if (name === 'style') value = (el as HTMLElement).style.cssText
      if (name === 'class') value = value.split(/\s+/).filter(Boolean).join(' ')
      return [name, value] as const
    })
    .filter(([name, value]) => !(name === 'style' || name === 'class') || value)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(
      ([name, value]) => ` ${name}="${escape(value).replace(/"/g, '&quot;')}"`,
    )
    .join('')
  return `<${tag}${attrs}>${normalize(el.childNodes)}</${tag}>`
}

import { createDefer } from './create-defer'

export function evaluate(script: string, scriptType?: string) {
  const scriptEl = document.createElement('script')
  if (scriptType) scriptEl.type = scriptType
  scriptEl.text = script
  document.head.appendChild(scriptEl)
  document.head.removeChild(scriptEl)
}

export function load(url: string, scriptType?: string) {
  const node = document.createElement('script')

  node.onload = onload
  node.onerror = onload

  const i = createDefer()

  function onload(e: Event | string) {
    node.onload = null
    node.onerror = null
    if (typeof e !== 'string' && e.type === 'load') {
      i.resolve()
    } else {
      i.reject()
    }
  }

  node.src = url
  node.async = false
  if (scriptType) node.type = scriptType

  document.head.appendChild(node)

  return i.promise()
}

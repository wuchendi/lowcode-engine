import type { IPublicModelClipboard } from '@cdlab996/lowcode-types'

function getDataFromPasteEvent(event: ClipboardEvent) {
  const { clipboardData } = event
  if (!clipboardData) {
    return null
  }

  try {
    // { componentsMap, componentsTree, ... }
    const data = JSON.parse(clipboardData.getData('text/plain'))
    if (!data) {
      return {}
    }
    if (data.componentsTree) {
      return data
    } else if (data.componentName) {
      return {
        componentsTree: [data],
      }
    }
  } catch (error) {
    // TODO: open the parser implement
    return {}
  }
}

export interface IClipboard extends IPublicModelClipboard {}

/** The system clipboard, through a hidden text area in each document used. */
class Clipboard implements IClipboard {
  private copyPasters = new WeakMap<Document, HTMLTextAreaElement>()

  private waitFn?: (data: any, e: ClipboardEvent) => void

  private copyPasterOf(doc: Document): HTMLTextAreaElement {
    const existing = this.copyPasters.get(doc)
    if (existing?.isConnected) return existing
    const copyPaster = doc.createElement('textarea')
    copyPaster.style.cssText = 'position: absolute;left: -9999px;top:-100px'
    copyPaster.addEventListener('paste', (e) => {
      const { waitFn } = this
      this.waitFn = undefined
      waitFn?.(getDataFromPasteEvent(e), e)
      copyPaster.blur()
    })
    doc.body.appendChild(copyPaster)
    this.copyPasters.set(doc, copyPaster)
    return copyPaster
  }

  setData(data: any): void {
    const copyPaster = this.copyPasterOf(document)
    copyPaster.value = typeof data === 'string' ? data : JSON.stringify(data)
    copyPaster.select()
    document.execCommand('copy')
    copyPaster.blur()
  }

  waitPasteData(
    keyboardEvent: KeyboardEvent,
    cb: (data: any, e: ClipboardEvent) => void,
  ) {
    const win = keyboardEvent.view
    if (!win) return
    this.copyPasterOf(win.document).select()
    this.waitFn = cb
  }
}

export const clipboard = new Clipboard()

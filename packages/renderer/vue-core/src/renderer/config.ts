import type { VueComponent } from '../adapter'
import { HtmlContent } from './html-content'

/** Renderer-wide settings shared by every `Renderer` on the page. */
export class RendererConfig {
  private builtins: Record<string, VueComponent> = { HtmlContent }
  private configProvider: VueComponent | null = null

  /** Wraps every renderer output, e.g. a UI library config provider. */
  setConfigProvider(comp: VueComponent | null) {
    this.configProvider = comp
  }

  getConfigProvider() {
    return this.configProvider
  }

  /** Components that win over the components map (the canvas has its own). */
  setBuiltins(builtins: Record<string, VueComponent>) {
    this.builtins = builtins
  }

  getBuiltins() {
    return this.builtins
  }
}

export const rendererConfig = new RendererConfig()

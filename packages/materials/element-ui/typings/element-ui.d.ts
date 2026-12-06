import type { ElementUIComponent } from 'element-ui/types/component'

// Exported by the library, missing in its types
declare module 'element-ui' {
  export class Scrollbar extends ElementUIComponent {}
}

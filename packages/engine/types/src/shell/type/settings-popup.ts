import type { ReactNode } from 'react'

/** Opens content next to the settings pane: what `PopupContext` gives. */
export interface IPublicTypeSettingsPopup {
  create(props?: { width?: number; canCloseByOutSideClick?: boolean }): {
    send(content: ReactNode, title: ReactNode): void
    show(target: Element, actionKey?: string): void
    /** Closes the popup if it shows this content. */
    close(): void
  }
}

import type { ReactElement } from 'react'

export type IPublicTypeHelpTipConfig =
  string | { url?: string; content?: string | ReactElement }

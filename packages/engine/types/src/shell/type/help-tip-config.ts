import type { ReactElement } from 'react'

export type HelpTipConfig =
  string | { url?: string; content?: string | ReactElement }

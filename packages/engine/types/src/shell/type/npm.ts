import type { NpmInfo } from './npm-info'

export interface LowCodeComponent {
  /**
   * Development mode
   */
  devMode: 'lowCode'
  /**
   * Component name
   */
  componentName: string
}

export type ProCodeComponent = NpmInfo
export type ComponentMap = ProCodeComponent | LowCodeComponent
export type ComponentsMap = ComponentMap[]

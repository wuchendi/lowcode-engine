import type { DocumentNode } from '../model'
import type { ComponentInstance, LocationDetail } from './'

export interface ActiveTarget {
  node: DocumentNode
  detail?: LocationDetail
  instance?: ComponentInstance
}

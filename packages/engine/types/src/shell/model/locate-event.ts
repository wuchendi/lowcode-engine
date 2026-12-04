import type { IPublicModelDocumentModel, IPublicModelDragObject } from './'

export interface IPublicModelLocateEvent {
  get type(): string

  /**
   * Browser window coordinates
   */
  readonly globalX: number
  readonly globalY: number

  /**
   * Original event
   */
  readonly originalEvent: MouseEvent | DragEvent

  /**
   * Browser event target
   */
  target?: Element | null

  canvasX?: number

  canvasY?: number

  /**
   * Fix-up flag: an event built by the initiator lacks canvasX/canvasY until it is fixed up
   */
  fixed?: true

  /**
   * Active or target document
   */
  documentModel?: IPublicModelDocumentModel | null

  get dragObject(): IPublicModelDragObject | null
}

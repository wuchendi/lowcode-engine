export interface IPublicModelSimulatorRender {
  /**
   * Components available in the canvas
   */
  components: {
    [key: string]: any
  }

  /**
   * Re-render the canvas
   */
  rerender: () => void
}

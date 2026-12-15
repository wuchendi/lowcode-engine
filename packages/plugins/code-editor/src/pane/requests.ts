/** To show a function of a page, or first to add it. */
export interface FunctionRequest {
  /** The document it was asked for */
  doc: unknown
  add: boolean
  functionName: string
  template?: string
}

/** Hands requests to the pane, which may open only because of the first. */
export function createFunctionRequests() {
  const waiting: FunctionRequest[] = []
  let handler: ((request: FunctionRequest) => void) | undefined
  return {
    send(request: FunctionRequest) {
      if (handler) handler(request)
      else waiting.push(request)
    },
    handle(fn: (request: FunctionRequest) => void) {
      handler = fn
      for (const request of waiting.splice(0)) fn(request)
      return () => {
        handler = undefined
      }
    },
  }
}

export type FunctionRequests = ReturnType<typeof createFunctionRequests>

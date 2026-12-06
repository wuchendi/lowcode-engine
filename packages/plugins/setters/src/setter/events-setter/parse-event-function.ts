/** The method an event function calls and the extra params it passes. */
export interface ParsedEventFunction {
  relatedEventName?: string
  paramStr?: string
}

/** The form the events setter writes, see `eventFunction`. */
const SETTER_FORM =
  /^function\s*\(\)\s*\{\s*return\s+this\.([\w$.]+)\.apply\(this,\s*Array\.prototype\.slice\.call\(arguments\)\.concat\(\[([\s\S]*)\]\)\)\s*;?\s*\}$/

/** The first `this.<name>(` call (or `this.<name>.apply|call(`) of a body. */
const THIS_CALL = /\bthis\.([\w$]+(?:\.[\w$]+)*?)(?:\.(?:apply|call))?\s*\(/

/** The JSFunction code that calls `relatedEventName` with the extra params. */
export function eventFunction(relatedEventName: string, paramStr?: string) {
  return `function(){return this.${relatedEventName}.apply(this,Array.prototype.slice.call(arguments).concat([${
    paramStr ? paramStr : ''
  }])) }`
}

/** Read the called method from the code of an event function. */
export function parseEventFunction(code: string): ParsedEventFunction {
  const setterForm = SETTER_FORM.exec(code.trim())
  if (setterForm) {
    return {
      relatedEventName: setterForm[1],
      paramStr: setterForm[2].trim() || undefined,
    }
  }
  const call = THIS_CALL.exec(code)
  return call ? { relatedEventName: call[1] } : {}
}

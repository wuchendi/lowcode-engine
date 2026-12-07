import type {
  IPublicModelNode,
  IPublicModelSettingField,
} from '@cdlab996/lowcode-types'
import { toCSS, toJSON } from 'cssjson'
import type { StyleData } from './types'

function getComputePropertyValue(
  node: IPublicModelNode | null,
  property: string,
) {
  const nativeNode = node?.getDOMNode()
  if (!nativeNode) return null
  try {
    return window.getComputedStyle(nativeNode, null).getPropertyValue(property)
  } catch (e) {
    console.error(e)
    return null
  }
}

/**
 * Get the placeholder value
 * @param field
 * @param property
 */
export function getPlaceholderPropertyValue(
  field: IPublicModelSettingField,
  property: string,
) {
  const propertyValue = getComputePropertyValue(field.node, toLine(property))

  if (propertyValue && propertyValue != 'auto') {
    if (property != 'backgroundColor') {
      return removeUnit(propertyValue)
    } else {
      return hexify(propertyValue)
    }
  }

  return propertyValue
}

export function removeUnit(value: string | number | null | undefined) {
  if (value != undefined && value != null) {
    return parseInt(String(value))
  }

  return null
}

export function addUnit(
  value: number | string | null | undefined,
  unit: string,
) {
  if (value != undefined && value != null) {
    return value + unit
  } else {
    return null
  }
}

export function isEmptyValue(value: unknown) {
  if (value == undefined || value == null) {
    return true
  }

  return false
}

/**
 * Convert camelCase to kebab-case CSS naming
 * @param styleKey
 */
export function toLine(styleKey: string) {
  return styleKey.replace(/([A-Z])/g, '-$1').toLowerCase()
}

export function toHump(name: string) {
  return name.replace(/-(\w)/g, (_all, letter: string) => letter.toUpperCase())
}

/**
 * Convert rgba to hex
 * @param color
 */
export function hexify(color: string) {
  const values = color
    .replace(/rgba?\(/, '')
    .replace(/\)/, '')
    .replace(/[\s+]/g, '')
    .split(',')
  const a = parseFloat(values[3])
  const r = Math.floor(a * parseInt(values[0]) + (1 - a) * 255)
  const g = Math.floor(a * parseInt(values[1]) + (1 - a) * 255)
  const b = Math.floor(a * parseInt(values[2]) + (1 - a) * 255)
  return `#${(`0${r.toString(16)}`).slice(-2)}${(`0${g.toString(16)}`).slice(
    -2,
  )}${(`0${b.toString(16)}`).slice(-2)}`
}

export function parseToCssCode(styleData: StyleData) {
  const parseStyleData: StyleData = {}
  for (const styleKey in styleData) {
    // CSS has no null
    if (styleData[styleKey] != null)
      parseStyleData[toLine(styleKey)] = styleData[styleKey]
  }

  const cssJson = {
    children: {
      '#main': {
        children: {},
        attributes: parseStyleData,
      },
    },
  }

  return toCSS(cssJson)
}

/** The style of a CSS code; the nulls of `current`, which it lacks, stay. */
export function parseToStyleData(cssCode: string, current: StyleData = {}) {
  const styleData: StyleData = Object.fromEntries(
    Object.entries(current).filter(([, value]) => value === null),
  )
  try {
    const cssJson = toJSON(cssCode)
    const cssJsonData = cssJson?.children?.['#main']?.attributes
    for (const key in cssJsonData) {
      styleData[toHump(key)] = cssJsonData[key]
    }
    // Convert the key
  } catch (e) {
    console.error(e)
  }

  return styleData
}
// Parse a single part of a multi-value style
export const parseValue = (
  styleValue: string | number | undefined,
  valueIndex: number,
) => {
  if (!styleValue) return
  const styleArray = String(styleValue).split(' ')
  const value = styleArray[valueIndex]
  const unifiedValue = unifyValue(value)
  return unifiedValue === 'auto' ? null : unifiedValue
}

// Strip the unit
export const unifyValue = (value: string) => {
  if (/^-?\d+px$/.test(value)) {
    return value.replace('px', '')
  }
  return value
}

// Normalize manually entered CSS
export const unifyStyle = (value: string) => {
  if (!value) return
  // Trim leading spaces and collapse repeated spaces between properties
  return value.trimStart().replace(/\s+/g, ' ')
}

export const getUnit = (value: unknown) => {
  if (typeof value !== 'string') return ''
  return value.replace(/^-?[0-9]\d*/g, '')
}

export function isCssVarBind(value: unknown) {
  return typeof value === 'string' && /var\(/.test(value)
}

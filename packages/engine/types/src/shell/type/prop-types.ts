/* eslint-disable max-len */
import type { PropConfig } from './'

export type PropType = BasicType | RequiredType | ComplexType
export type BasicType =
  | 'array'
  | 'bool'
  | 'func'
  | 'number'
  | 'object'
  | 'string'
  | 'node'
  | 'element'
  | 'any'
export type ComplexType =
  OneOf | OneOfType | ArrayOf | ObjectOf | Shape | Exact | InstanceOf

export interface RequiredType {
  type: BasicType
  isRequired?: boolean
}

export interface OneOf {
  type: 'oneOf'
  value: string[]
  isRequired?: boolean
}
export interface OneOfType {
  type: 'oneOfType'
  value: PropType[]
  isRequired?: boolean
}
export interface ArrayOf {
  type: 'arrayOf'
  value: PropType
  isRequired?: boolean
}
export interface ObjectOf {
  type: 'objectOf'
  value: PropType
  isRequired?: boolean
}
export interface Shape {
  type: 'shape'
  value: PropConfig[]
  isRequired?: boolean
}
export interface Exact {
  type: 'exact'
  value: PropConfig[]
  isRequired?: boolean
}

export interface InstanceOf {
  type: 'instanceOf'
  value: PropConfig
  isRequired?: boolean
}

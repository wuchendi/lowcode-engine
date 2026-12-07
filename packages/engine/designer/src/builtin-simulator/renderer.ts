import type {
  IPublicTypeComponentInstance,
  IPublicTypeSimulatorRenderer,
} from '@cdlab996/lowcode-types'
import type { Component } from '../simulator'

export type BuiltinSimulatorRenderer = IPublicTypeSimulatorRenderer<
  Component,
  IPublicTypeComponentInstance
>

export function isSimulatorRenderer(obj: any): obj is BuiltinSimulatorRenderer {
  return obj && obj.isSimulatorRenderer
}

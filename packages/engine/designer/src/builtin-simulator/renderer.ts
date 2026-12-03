import type { Component } from '../simulator'
import type {
  IPublicTypeComponentInstance,
  IPublicTypeSimulatorRenderer,
} from '@cdlab996/lowcode-types'

export type BuiltinSimulatorRenderer = IPublicTypeSimulatorRenderer<
  Component,
  IPublicTypeComponentInstance
>

export function isSimulatorRenderer(obj: any): obj is BuiltinSimulatorRenderer {
  return obj && obj.isSimulatorRenderer
}

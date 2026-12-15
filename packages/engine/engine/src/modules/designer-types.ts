import type * as designer from '@cdlab996/lowcode-designer'
import type * as core from '@cdlab996/lowcode-engine-core'

// This strips the value members of Node / DocumentModel etc. and keeps only the types
export type Node = designer.Node
export type DocumentModel = designer.DocumentModel
export type RootNode = designer.IRootNode
export type EditingTarget = designer.EditingTarget
export type SaveHandler = designer.SaveHandler
export type ComponentMeta = designer.ComponentMeta
export type SettingField = designer.SettingField
export type ILowCodePluginManager = core.ILowCodePluginManager
export type PluginPreference = core.PluginPreference

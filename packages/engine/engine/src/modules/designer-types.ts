import type * as designer from '@cdlab996/lowcode-designer'

// 这样做的目的是为了去除 Node / DocumentModel 等的值属性，仅保留类型属性
export type Node = designer.Node
export type DocumentModel = designer.DocumentModel
export type RootNode = designer.IRootNode
export type EditingTarget = designer.EditingTarget
export type SaveHandler = designer.SaveHandler
export type ComponentMeta = designer.ComponentMeta
export type SettingField = designer.SettingField
export type ILowCodePluginManager = designer.ILowCodePluginManager
export type PluginPreference = designer.PluginPreference

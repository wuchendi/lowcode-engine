import {
  Canvas,
  Command,
  Common,
  CommonUI,
  Config,
  Hotkey,
  Logger,
  Material,
  Plugins,
  Project,
  Setters,
  SimulatorHost,
  Skeleton,
} from './api'
import { createSettingFieldView } from './api/commonUI'
import {
  Clipboard,
  Detecting,
  DocumentModel,
  Dragon,
  History,
  Node,
  NodeChildren,
  Prop,
  Selection,
  SettingField,
  SettingTopEntry,
  SkeletonItem,
} from './model'

export * from './symbols'

/**
 * API design conventions for all shell-layer models:
 *  1. Every API namespace is organized into variables / functions / events
 *  2. Events are named on[Will|Did]VerbNoun?, see https://code.visualstudio.com/api/references/vscode-api#events
 *  3. Disposable pattern: functions that bind events or hotkeys return an unbind function
 *  4. Properties are exposed as .xxx getters, never as .getXxx()
 */
export {
  Canvas,
  Clipboard,
  Command,
  Common,
  CommonUI,
  Config,
  createSettingFieldView,
  Detecting,
  DocumentModel,
  Dragon,
  History,
  Hotkey,
  Logger,
  Material,
  Node,
  NodeChildren,
  Plugins,
  Project,
  Prop,
  Selection,
  Setters,
  SettingField as SettingPropEntry,
  SettingField,
  SettingTopEntry,
  SimulatorHost,
  Skeleton,
  SkeletonItem,
}

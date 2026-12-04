import type { INode, ISettingField } from '@cdlab996/lowcode-designer'
import { Node, SettingField } from '@cdlab996/lowcode-shell'
import type {
  IPublicModelNode,
  IShellModelFactory,
} from '@cdlab996/lowcode-types'
import type { IPublicModelSettingField } from '../../../types/src/shell/model/setting-field'

class ShellModelFactory implements IShellModelFactory {
  createNode(node: INode | null | undefined): IPublicModelNode | null {
    return Node.create(node)
  }
  createSettingField(prop: ISettingField): IPublicModelSettingField {
    return SettingField.create(prop)
  }
}
export const shellModelFactory = new ShellModelFactory()

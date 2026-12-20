import type {
  INode,
  SettingField as InnerSettingField,
} from '@cdlab996/lowcode-designer'
import { Node, SettingField } from '@cdlab996/lowcode-shell'
import type {
  DocumentNode,
  IShellModelFactory,
  SettingField as PublicSettingField,
} from '@cdlab996/lowcode-types'

class ShellModelFactory implements IShellModelFactory {
  createNode(node: INode | null | undefined): DocumentNode | null {
    return Node.create(node)
  }
  createSettingField(prop: InnerSettingField): PublicSettingField {
    return SettingField.create(prop)
  }
}
export const shellModelFactory = new ShellModelFactory()

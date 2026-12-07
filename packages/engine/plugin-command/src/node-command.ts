import type {
  IPublicModelPluginContext,
  IPublicTypeNodeSchema,
  IPublicTypePlugin,
} from '@cdlab996/lowcode-types'
import { isNodeSchema } from '@cdlab996/lowcode-utils'

export const nodeCommand: IPublicTypePlugin = (
  ctx: IPublicModelPluginContext,
) => {
  const { command, project } = ctx
  return {
    init() {
      command.registerCommand({
        name: 'add',
        description: 'Add a node to the canvas.',
        handler: (param: {
          parentNodeId: string
          nodeSchema: IPublicTypeNodeSchema
          index: number
        }) => {
          const { parentNodeId, nodeSchema, index } = param
          const { project } = ctx
          const parentNode = project.currentDocument?.getNodeById(parentNodeId)
          if (!parentNode) {
            throw new Error(`Can not find node '${parentNodeId}'.`)
          }

          if (!parentNode.isContainerNode) {
            throw new Error(`Node '${parentNodeId}' is not a container node.`)
          }

          if (!isNodeSchema(nodeSchema)) {
            throw new Error('Invalid node.')
          }

          if (index < 0 || index > (parentNode.children?.size || 0)) {
            throw new Error(`Invalid index '${index}'.`)
          }

          project.currentDocument?.insertNode(parentNode, nodeSchema, index)
        },
        parameters: [
          {
            name: 'parentNodeId',
            description: 'The id of the parent node.',
          },
          {
            name: 'nodeSchema',
            description: 'The node to be added.',
          },
          {
            name: 'index',
            description: 'The index of the node to be added.',
          },
        ],
      })

      command.registerCommand({
        name: 'move',
        description: 'Move a node to another node.',
        handler(param: {
          nodeId: string
          targetNodeId: string
          index: number
        }) {
          const { nodeId, targetNodeId, index = 0 } = param

          if (!nodeId) {
            throw new Error('Invalid node id.')
          }

          if (!targetNodeId) {
            throw new Error('Invalid target node id.')
          }

          const node = project.currentDocument?.getNodeById(nodeId)
          const targetNode = project.currentDocument?.getNodeById(targetNodeId)
          if (!node) {
            throw new Error(`Can not find node '${nodeId}'.`)
          }

          if (!targetNode) {
            throw new Error(`Can not find node '${targetNodeId}'.`)
          }

          if (!targetNode.isContainerNode) {
            throw new Error(`Node '${targetNodeId}' is not a container node.`)
          }

          if (index < 0 || index > (targetNode.children?.size || 0)) {
            throw new Error(`Invalid index '${index}'.`)
          }

          project.currentDocument?.removeNode(node)
          project.currentDocument?.insertNode(targetNode, node, index)
        },
        parameters: [
          {
            name: 'nodeId',
            description: 'The id of the node to be moved.',
          },
          {
            name: 'targetNodeId',
            description: 'The id of the target node.',
          },
          {
            name: 'index',
            description: 'The index of the node to be moved.',
          },
        ],
      })

      command.registerCommand({
        name: 'remove',
        description: 'Remove a node from the canvas.',
        handler(param: { nodeId: string }) {
          const { nodeId } = param

          const node = project.currentDocument?.getNodeById(nodeId)
          if (!node) {
            throw new Error(`Can not find node '${nodeId}'.`)
          }

          project.currentDocument?.removeNode(node)
        },
        parameters: [
          {
            name: 'nodeId',
            description: 'The id of the node to be removed.',
          },
        ],
      })

      command.registerCommand({
        name: 'update',
        description: 'Update a node.',
        handler(param: { nodeId: string; nodeSchema: IPublicTypeNodeSchema }) {
          const { nodeId, nodeSchema } = param

          const node = project.currentDocument?.getNodeById(nodeId)
          if (!node) {
            throw new Error(`Can not find node '${nodeId}'.`)
          }

          if (!isNodeSchema(nodeSchema)) {
            throw new Error('Invalid node.')
          }

          node.importSchema(nodeSchema)
        },
        parameters: [
          {
            name: 'nodeId',
            description: 'The id of the node to be updated.',
          },
          {
            name: 'nodeSchema',
            description: 'The node to be updated.',
          },
        ],
      })

      command.registerCommand({
        name: 'updateProps',
        description: 'Update the properties of a node.',
        handler(param: { nodeId: string; props: Record<string, any> }) {
          const { nodeId, props } = param

          const node = project.currentDocument?.getNodeById(nodeId)
          if (!node) {
            throw new Error(`Can not find node '${nodeId}'.`)
          }

          Object.keys(props).forEach((key) => {
            node.setPropValue(key, props[key])
          })
        },
        parameters: [
          {
            name: 'nodeId',
            description: 'The id of the node to be updated.',
          },
          {
            name: 'props',
            description: 'The properties to be updated.',
          },
        ],
      })

      command.registerCommand({
        name: 'removeProps',
        description: 'Remove the properties of a node.',
        handler(param: { nodeId: string; propNames: string[] }) {
          const { nodeId, propNames } = param

          const node = project.currentDocument?.getNodeById(nodeId)
          if (!node) {
            throw new Error(`Can not find node '${nodeId}'.`)
          }

          propNames.forEach((key) => {
            node.props?.getProp(key)?.remove()
          })
        },
        parameters: [
          {
            name: 'nodeId',
            description: 'The id of the node to be updated.',
          },
          {
            name: 'propNames',
            description: 'The properties to be removed.',
          },
        ],
      })
    },
    destroy() {
      command.unregisterCommand('node:add')
      command.unregisterCommand('node:move')
      command.unregisterCommand('node:remove')
      command.unregisterCommand('node:update')
      command.unregisterCommand('node:updateProps')
      command.unregisterCommand('node:removeProps')
    },
  }
}

nodeCommand.pluginName = '___node_command___'
nodeCommand.meta = {
  commandScope: 'node',
}

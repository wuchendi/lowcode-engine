/** Ids of every node in a schema tree, depth first. */
export function getIdsFromSchema(schema: any, ids: any[] = []): any[] {
  if (!schema) return ids
  const { componentName, id, children } = schema
  if (componentName) {
    ids.push(id)
  }
  if (Array.isArray(children) && children.length > 0) {
    children.forEach((node) => getIdsFromSchema(node, ids))
  }
  return ids
}

/** The node of a schema tree with the given id, or null. */
export function getNodeFromSchemaById(schema: any, _id: any): any {
  if (!schema) return null
  const { id, children } = schema
  let retNode = null
  if (_id === id) return schema
  if (Array.isArray(children) && children.length > 0) {
    children.some((node) => {
      retNode = getNodeFromSchemaById(node, _id)
      return !!retNode
    })
  }
  return retNode
}

import { getNodeSchemaById } from '../../src/schema'

describe('getNodeSchemaById', () => {
  it('should find a node in the schema', () => {
    // Create your test schema and node ID
    const testSchema = {
      id: 'root',
      children: [
        {
          id: 'child1',
          children: [
            {
              id: 'child1.1',
            },
          ],
        },
      ],
    }
    const nodeId = 'child1.1'

    const result = getNodeSchemaById(testSchema, nodeId)

    // Define the expected output
    const expectedOutput = {
      id: 'child1.1',
    }

    // Assert that the result matches the expected output
    expect(result).toEqual(expectedOutput)
  })

  // Add more test cases for other scenarios
})

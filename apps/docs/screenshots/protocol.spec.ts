import { readFileSync } from 'node:fs'
import { expect, openDesigner, test } from '../../../e2e/designer'

const path = (name: string) => new URL(name, import.meta.url).pathname
const project = JSON.parse(
  readFileSync(path('../snippets/protocol/project.json'), 'utf8'),
)

test('the example of the protocol runs', async ({ page }) => {
  const requests: string[] = []
  await page.route('**/api/users**', (route) => {
    requests.push(new URL(route.request().url()).search)
    return route.fulfill({
      // The sample has no `dataHandler`: the response is the data
      json: [
        { name: '林一', active: true },
        { name: '周二', active: false },
        { name: '陈三', active: true },
      ],
    })
  })
  const frame = await openDesigner(page, 'react')
  await page.evaluate(
    (project) => (window as any).lowcodeEngine.project.importSchema(project),
    project,
  )
  await expect(frame.locator('.users p')).toHaveText(['林一', '陈三'])
  // An empty keyword is left out
  expect(requests).toEqual(['?size=20'])

  await frame.getByRole('button').click()
  await expect.poll(() => requests.length).toBe(2)

  await page.evaluate(() =>
    (window as any).lowcodeEngine.project.currentDocument.selection.clear(),
  )
  await page.mouse.move(5, 5)
  await page.waitForTimeout(600)
  await frame
    .locator('.users')
    .screenshot({ path: path('../public/design/protocol.png') })
})

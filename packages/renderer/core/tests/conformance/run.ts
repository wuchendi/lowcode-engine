import { describe, expect, it } from 'vitest'
import type { Fixture } from './fixtures'
import { fixtures } from './fixtures'
import { normalize } from './normalize'

/** A fixture mounted by an adapter. */
export interface Mounted {
  /** The element holding the page's root element. */
  container: Element
  /** Resolves once the renders queued by a change are done. */
  flush(): Promise<void>
  unmount(): void
}

/**
 * Runs the conformance fixtures on an adapter: `mount` renders the fixture's
 * page with its messages, the stubs and the `zh-CN` locale.
 */
export function runConformance(
  name: string,
  mount: (fixture: Fixture) => Mounted | Promise<Mounted>,
  /** Fixtures that do not apply, by name, with the reason. */
  skip: Record<string, string> = {},
) {
  describe(`conformance: ${name}`, () => {
    for (const fixture of fixtures) {
      it.skipIf(fixture.name in skip)(fixture.name, async () => {
        const mounted = await mount(fixture)
        try {
          await mounted.flush()
          const html = [normalize(mounted.container.childNodes)]
          for (const selector of fixture.click ?? []) {
            const target = mounted.container.querySelector(selector)
            expect(target, selector).not.toBeNull()
            ;(target as HTMLElement).click()
            await mounted.flush()
            html.push(normalize(mounted.container.childNodes))
          }
          expect(html).toEqual(
            fixture.html.map(
              (content) => `<div class="lce-page">${content}</div>`,
            ),
          )
        } finally {
          mounted.unmount()
        }
      })
    }
  })
}

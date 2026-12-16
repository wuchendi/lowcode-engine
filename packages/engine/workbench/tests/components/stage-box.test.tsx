import { createServices } from '@cdlab996/lowcode-engine-core'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { StageBox } from '../../src/components/stage-box'
import { Stage } from '../../src/stage'
import { Workbench } from '../../src/workbench'

afterEach(cleanup)

const $ = (selector: string) => document.querySelector<HTMLElement>(selector)

const current = () =>
  $('.skeleton-stagebox-stage:not(.skeleton-stagebox-refer) .page')?.textContent

const Page = ({ name, to }: { name: string; to?: string }) => (
  <>
    <b className="page">{name}</b>
    {to && (
      <button type="button" className={`to-${to}`} data-stage-target={to} />
    )}
  </>
)

it('opens the stages of fields, goes back one or to the first', () => {
  const workbench = new Workbench(createServices())
  workbench.stages.set('a', new Stage(<Page name="A" to="b" />, 'Title A'))
  workbench.stages.set('b', new Stage(<Page name="B" />, 'Title B'))
  render(
    <StageBox workbench={workbench}>
      <Page name="root" to="a" />
    </StageBox>,
  )
  const title = () =>
    $(
      '.skeleton-stagebox-stage:not(.skeleton-stagebox-refer) .skeleton-stagebox-stage-title',
    )?.textContent
  const click = (selector: string) => fireEvent.click($(selector)!)
  const inCurrent = (target: string) =>
    `.skeleton-stagebox-stage:not(.skeleton-stagebox-refer) [data-stage-target="${target}"]`

  expect([current(), title()]).toEqual(['root', undefined])
  click(inCurrent('a'))
  expect([current(), title()]).toEqual(['A', 'Title A'])
  click(inCurrent('b'))
  expect([current(), title()]).toEqual(['B', 'Title B'])
  click(inCurrent('stageback'))
  expect(current()).toBe('A')
  click(inCurrent('b'))
  click(inCurrent('stageexit'))
  expect([current(), title()]).toEqual(['root', undefined])
})

import type { FrameworkOptions } from '@cdlab996/lowcode-code-generator'
import { definePlugin } from '@cdlab996/lowcode-engine'
import { createElement } from 'react'
import { GeneratorButton } from './generator-dialog'
import { createIntl } from './locale'

/** Framework of the generated project, and its package / zip name (default `lowcode-app`). */
export type Options = FrameworkOptions & { name?: string }

/** A button that generates the project and downloads it. */
export default definePlugin({
  name: 'PluginCodeGenerator',
  setup(ctx, options: Options) {
    ctx.skeleton.add({
      area: 'topArea',
      type: 'Widget',
      name: 'codeGenerator',
      props: { align: 'right' },
      content: createElement(GeneratorButton, {
        ctx,
        framework: options,
        name: options.name ?? 'lowcode-app',
        intl: createIntl(ctx),
      }),
    })
  },
})

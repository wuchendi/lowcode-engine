import type { FrameworkOptions } from '@cdlab996/lowcode-code-generator'
import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import { createElement } from 'react'
import { GeneratorButton } from './generator-dialog'
import { createIntl } from './locale'

/** Framework of the generated project, and its package / zip name (default `lowcode-app`). */
export type Options = FrameworkOptions & { name?: string }

const PluginCodeGenerator = (
  ctx: IPublicModelPluginContext,
  options: Options,
) => {
  return {
    init() {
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
  }
}

PluginCodeGenerator.pluginName = 'PluginCodeGenerator'
PluginCodeGenerator.meta = {
  preferenceDeclaration: {
    title: 'PluginCodeGenerator Plugin Parameter Definition',
    properties: [
      {
        key: 'framework',
        type: 'string',
        description: 'Framework of the generated project: vue or react',
      },
      {
        key: 'vue',
        type: 'number',
        description: 'Vue version (framework vue): 2 or 3',
      },
      {
        key: 'name',
        type: 'string',
        description: 'Name of the generated package',
      },
    ],
  },
}

export default PluginCodeGenerator

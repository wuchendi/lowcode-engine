import type { IPublicModelPluginContext } from '@cdlab996/lowcode-types'
import React from 'react'

/** The logo at the left of the top bar, linking to `href`. */
export function createLogoPlugin(logo: { src: string; href?: string }) {
  const LogoPlugin = (ctx: IPublicModelPluginContext) => ({
    init() {
      ctx.skeleton.add({
        area: 'topArea',
        type: 'Widget',
        name: 'logo',
        content: () => (
          <div className="lowcode-plugin-logo">
            <a
              className="logo tw:block tw:h-[26px] tw:w-[139px] tw:cursor-pointer tw:bg-contain tw:bg-center tw:bg-no-repeat"
              target="_blank"
              rel="noreferrer"
              href={logo.href ?? 'https://lowcode-engine.cn'}
              style={{ backgroundImage: `url(${logo.src})` }}
            />
          </div>
        ),
        props: { align: 'left' },
      })
    },
  })
  LogoPlugin.pluginName = 'LogoPlugin'
  return LogoPlugin
}

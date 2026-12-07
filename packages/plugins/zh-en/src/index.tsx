import { TranslationOutlined } from '@ant-design/icons'
import { common, commonUI } from '@cdlab996/lowcode-engine'
import type {
  IPublicModelPluginContext,
  PluginProps,
} from '@cdlab996/lowcode-types'
import { PureComponent } from 'react'
import { intl } from './locale'
import './index.css'

const { utils } = common
const { Tooltip } = commonUI

class ZhEn extends PureComponent<PluginProps> {
  static displayName = 'LowcodeZhEn'

  state = {
    locale: utils.getLocale(),
  }

  private dispose = utils.onChangeLocale((locale) => {
    this.setState({
      locale,
    })
    window.location.reload()
  })

  componentWillUnmount() {
    this.dispose()
  }

  render() {
    const isZh = this.state.locale === 'zh-CN'
    return (
      <Tooltip title={intl('To Locale')} placement="right">
        <div
          className="lowcode-plugin-zh-en"
          onClick={() => {
            utils.setLocale(isZh ? 'en-US' : 'zh-CN')
          }}
        >
          <TranslationOutlined style={{ fontSize: 20 }} />
        </div>
      </Tooltip>
    )
  }
}

const plugin = (ctx: IPublicModelPluginContext) => {
  return {
    // Plugin name, unique within the registry
    name: 'PluginZhEn',
    // Plugin dependencies (array of plugin names)
    dep: [],
    // Plugin init function, called right after the engine initializes
    init() {
      // Add a panel to the engine
      ctx.skeleton.add({
        area: 'leftArea',
        type: 'Widget',
        name: 'zhEn',
        content: ZhEn,
        contentProps: {},
        props: {
          align: 'bottom',
        },
      })
    },
  }
}

plugin.pluginName = 'PluginZhEn'

export default plugin

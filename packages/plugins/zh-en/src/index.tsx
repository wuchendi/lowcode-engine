import { TranslationOutlined } from '@ant-design/icons'
import {
  definePlugin,
  getLocale,
  onChangeLocale,
  setLocale,
} from '@cdlab996/lowcode-engine'
import { Tooltip } from 'antd'
import { PureComponent } from 'react'
import { intl } from './locale'
import './index.css'

class ZhEn extends PureComponent {
  static displayName = 'LowcodeZhEn'

  state = {
    locale: getLocale(),
  }

  private dispose = onChangeLocale((locale) => {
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
            setLocale(isZh ? 'en-US' : 'zh-CN')
          }}
        >
          <TranslationOutlined style={{ fontSize: 20 }} />
        </div>
      </Tooltip>
    )
  }
}

export default definePlugin({
  name: 'PluginZhEn',
  setup(ctx) {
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
})

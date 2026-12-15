import type { Designer } from '@cdlab996/lowcode-designer'
import { DesignerView } from '@cdlab996/lowcode-designer'
import { AssetsToken } from '@cdlab996/lowcode-engine-core'
import type { Asset } from '@cdlab996/lowcode-utils'
import type React from 'react'
import { PureComponent } from 'react'
import './index.css'

export interface PluginProps {
  designer: Designer
}

interface DesignerPluginState {
  componentMetadatas?: any[] | null
  library?: any[] | null
  extraEnvironment?: Asset | null
  renderEnv?: string
  device?: string
  locale?: string
  designMode?: string
  deviceClassName?: string
  simulatorUrl: Asset | null
  // @TODO type definitions
  requestHandlersMap: any
}

export default class DesignerPlugin extends PureComponent<
  PluginProps,
  DesignerPluginState
> {
  static displayName: 'LowcodePluginDesigner'

  state: DesignerPluginState = {
    componentMetadatas: null,
    library: null,
    extraEnvironment: null,
    renderEnv: 'default',
    device: 'default',
    locale: '',
    designMode: 'live',
    deviceClassName: '',
    simulatorUrl: null,
    requestHandlersMap: null,
  }

  private disposes: (() => void)[] = []

  componentDidMount() {
    const { config, services } = this.props.designer
    const assets = services.get(AssetsToken)
    const setAssets = () => {
      if (!assets.value || this.state.library) return
      const { components, packages, extraEnvironment } = assets.value as any
      this.setState({
        componentMetadatas: components || [],
        library: packages || [],
        extraEnvironment,
        renderEnv: config.get('renderEnv'),
        designMode: config.get('designMode'),
        deviceClassName: config.get('deviceClassName'),
        simulatorUrl: config.get('simulatorUrl'),
      })
    }
    this.disposes = [
      assets.onChange(setAssets),
      config.onGot('locale', (locale) => this.setState({ locale })),
      config.onGot('device', (device) => this.setState({ device })),
      config.onGot('requestHandlersMap', (requestHandlersMap) =>
        this.setState({ requestHandlersMap }),
      ),
    ]
    setAssets()
  }

  componentWillUnmount() {
    for (const dispose of this.disposes) dispose()
  }

  render(): React.ReactNode {
    const { designer } = this.props
    const {
      componentMetadatas,
      library,
      extraEnvironment,
      renderEnv,
      device,
      designMode,
      deviceClassName,
      simulatorUrl,
      requestHandlersMap,
      locale,
    } = this.state

    if (!library || !componentMetadatas) {
      // TODO: use a Loading
      return null
    }

    return (
      <DesignerView
        className="lowcode-plugin-designer"
        designer={designer}
        componentMetadatas={componentMetadatas}
        simulatorProps={{
          library,
          extraEnvironment,
          renderEnv,
          device,
          locale,
          designMode,
          deviceClassName,
          simulatorUrl,
          requestHandlersMap,
        }}
      />
    )
  }
}

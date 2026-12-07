import adapter from '../adapter'
import type { IGeneralConstructor } from '../types'

export default function divFactory(): IGeneralConstructor {
  const { PureComponent, createElement } = adapter.getRuntime()
  const Div = class extends PureComponent {
    static displayName = 'Div'

    static version = '0.0.0'

    render() {
      return createElement('div', this.props)
    }
  }
  return Div as unknown as IGeneralConstructor
}

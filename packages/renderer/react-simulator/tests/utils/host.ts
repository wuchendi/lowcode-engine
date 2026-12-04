import { uiComponents } from '../../../react-core/tests/utils/ui-components'
import defaultSchema from '../schema/basic'
import { Page } from './components'

class Designer {
  componentsMap = {
    ...uiComponents,
    Page,
  }
}

class Host {
  designer = new Designer()

  connect = () => {}

  autorun = (fn: Function) => {
    fn()
  }

  autoRender = true

  componentsConsumer = {
    consume() {},
  }

  schema = defaultSchema

  project = {
    documents: [
      {
        id: '1',
        path: '/',
        fileName: '',
        export: () => {
          return this.schema
        },
        getNode: () => {},
      },
    ],
    get: () => ({}),
  }

  setInstance() {}

  designMode = 'design'

  get() {}

  injectionConsumer = {
    consume() {},
  }

  i18nConsumer = {
    consume() {},
  }

  /** 下列的函数或者方法是方便测试用 */
  mockSchema = (schema: any) => {
    this.schema = schema
  }
}

if (!(window as any).LCSimulatorHost) {
  ;(window as any).LCSimulatorHost = new Host()
}

export default (window as any).LCSimulatorHost

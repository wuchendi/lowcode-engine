import { uiComponents } from './ui-components'

const Div = ({ _leaf, ...rest }: any) => <div {...rest}>{rest.children}</div>

const MiniRenderDiv = ({ _leaf, ...rest }: any) => {
  return <div {...rest}>{rest.children}</div>
}

const Text = ({ _leaf, ...rest }: any) => <div {...rest}>{rest.content}</div>

const SlotComponent = (props: any) => props.mobileSlot

const components = {
  ...uiComponents,
  ErrorComponent: uiComponents.Select,
  Div,
  SlotComponent,
  Text,
  MiniRenderDiv,
}

export default components

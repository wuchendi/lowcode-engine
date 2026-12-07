import { findDOMNode } from '@cdlab996/lowcode-utils'
import React, {
  Component,
  createContext,
  createElement,
  forwardRef,
  PureComponent,
} from 'react'
import ReactDOM from 'react-dom'
import {
  adapter,
  addonRendererFactory,
  blockRendererFactory,
  componentRendererFactory,
  pageRendererFactory,
  tempRendererFactory,
  // rendererFactory,
  // types,
} from '../../../src/core'

;(window as any).React = React
;(window as any).ReactDom = ReactDOM

adapter.setRuntime({
  Component,
  PureComponent,
  createContext,
  createElement,
  forwardRef,
  findDOMNode,
})

adapter.setRenderers({
  PageRenderer: pageRendererFactory(),
  ComponentRenderer: componentRendererFactory(),
  BlockRenderer: blockRendererFactory(),
  AddonRenderer: addonRendererFactory(),
  TempRenderer: tempRendererFactory(),
  DivRenderer: blockRendererFactory(),
})

// function factory(): types.IRenderComponent {
//   const Renderer = rendererFactory();
//   return class ReactRenderer extends Renderer implements Component {
//     readonly props: types.IRendererProps;

//     context: ContextType<any>;

//     setState: (
//       state: types.IRendererState,
//       callback?: () => void,
//     ) => void;

//     forceUpdate: (callback?: () => void) => void;

//     refs: {
//       [key: string]: ReactInstance;
//     };

//     constructor(props: types.IRendererProps, context: ContextType<any>) {
//       super(props, context);
//     }

//     isValidComponent(obj: any) {
//       return obj?.prototype?.isReactComponent || obj?.prototype instanceof Component;
//     }
//   };
// }

// export default factory();

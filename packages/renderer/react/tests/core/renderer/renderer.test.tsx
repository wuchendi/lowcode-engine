import { render } from '@testing-library/react'
import schema from '../fixtures/schema/basic'
import '../utils/react-env-init'
import rendererFactory from '../../../src/core/renderer/renderer'
import components from '../utils/components'

const Renderer = rendererFactory()

/** Renders the schema; `Div` is a spy, to read the props it rendered with. */
async function getComp(schema, others = {}) {
  const Div = vi.fn(components.Div)
  const component = render(
    <Renderer
      schema={schema}
      components={{ ...components, Div } as any}
      {...others}
    />,
  )
  await new Promise((resolve) => setTimeout(resolve, 20))
  const all = (selector: string) =>
    Array.from(component.container.querySelectorAll(selector))
  return { component, Div, all }
}

const lastProps = (Div: any) => Div.mock.lastCall[0]

describe('Base Render', () => {
  it('renderComp', () => {
    const content = (
      <Renderer schema={schema as any} components={components as any} />
    )
    const { asFragment } = render(content)
    expect(asFragment()).toMatchSnapshot()
  })
})

describe('JSExpression', () => {
  it('base props', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      children: [
        {
          componentName: 'Div',
          props: {
            className: 'div-ut',
            text: '123',
            visible: true,
          },
        },
      ],
    }

    const { Div, all } = await getComp(schema)
    const divs = all('.div-ut')
    expect(divs).toHaveLength(1)
    expect(divs[0].getAttribute('text')).toBe('123')
    expect(lastProps(Div).visible).toBe(true)
  })

  it('JSExpression props', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      state: {
        isShowDialog: true,
      },
      children: [
        {
          componentName: 'Div',
          props: {
            className: 'div-ut',
            visible: {
              type: 'JSExpression',
              value: 'this.state.isShowDialog',
            },
          },
        },
      ],
    }

    const { Div, all } = await getComp(schema)
    expect(all('.div-ut')).toHaveLength(1)
    expect(lastProps(Div).visible).toBe(true)
  })

  it('JSExpression props with loop', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      state: {
        isShowDialog: true,
      },
      children: [
        {
          componentName: 'Div',
          loop: [
            {
              name: '1',
            },
            {
              name: '2',
            },
          ],
          props: {
            className: 'div-ut',
            name1: {
              type: 'JSExpression',
              value: 'this.item.name',
            },
            name2: {
              type: 'JSExpression',
              value: 'item.name',
            },
          },
        },
      ],
    }

    const { all } = await getComp(schema, { thisRequiredInJSE: false })
    const divs = all('.div-ut')
    expect(divs).toHaveLength(2)
    ;[1, 2].forEach((i) => {
      expect(divs[0].getAttribute(`name${i}`)).toBe('1')
      expect(divs[1].getAttribute(`name${i}`)).toBe('2')
    })
  })

  it('JSExpression props with loop, and thisRequiredInJSE is true', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      state: {
        isShowDialog: true,
      },
      children: [
        {
          componentName: 'Div',
          loop: [
            {
              name: '1',
            },
            {
              name: '2',
            },
          ],
          props: {
            className: 'div-ut',
            name1: {
              type: 'JSExpression',
              value: 'this.item.name',
            },
            name2: {
              type: 'JSExpression',
              value: 'item.name',
            },
          },
        },
      ],
    }

    const { all } = await getComp(schema)
    const divs = all('.div-ut')
    expect(divs).toHaveLength(2)
    ;[0, 1].forEach((i) => {
      expect(divs[i].getAttribute('name1')).toBe(i + 1 + '')
      expect(divs[i].hasAttribute('name2')).toBe(false)
    })
  })

  // it('JSFunction props with loop', (done) => {
  //   const schema = {
  //     componentName: 'Page',
  //     props: {},
  //     state: {
  //       isShowDialog: true,
  //     },
  //     children: [
  //       {
  //         componentName: "Div",
  //         loop: [
  //           {
  //             name: '1',
  //           },
  //           {
  //             name: '2'
  //           }
  //         ],
  //         props: {
  //           className: "div-ut",
  //           onClick1: {
  //             type: 'JSFunction',
  //             value: '() => this.item.name',
  //           },
  //           onClick2: {
  //             type: 'JSFunction',
  //             value: 'function(){ return this.item.name }',
  //           },
  //           onClick3: {
  //             type: 'JSFunction',
  //             value: 'function(){ return item.name }',
  //           },
  //           onClick4: {
  //             type: 'JSFunction',
  //             value: '() => item.name',
  //           }
  //         }
  //       }
  //     ]
  //   };

  //   getComp(schema, components.Div).then(({ component, inst }) => {
  //     // expect(inst[0].props.visible).toBeTruthy();
  //     expect(inst.length).toEqual(2);
  //     [1, 2, 3, 4].forEach((i) => {
  //       expect(inst[0].props[`onClick${i}`]()).toBe('1');
  //       expect(inst[1].props[`onClick${i}`]()).toBe('2');
  //     })
  //     componentSnapshot = component;
  //     done();
  //   });
  // });

  it('JSFunction props', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      state: {
        isShowDialog: true,
      },
      children: [
        {
          componentName: 'Div',
          props: {
            className: 'div-ut',
            onClick: {
              type: 'JSFunction',
              value: 'function() {return this.state.isShowDialog}',
            },
          },
        },
      ],
    }

    const { Div, all } = await getComp(schema)
    expect(all('.div-ut')).toHaveLength(1)
    const { onClick } = lastProps(Div)
    expect(typeof onClick).toBe('function')
    expect(onClick()).toBe(true)
  })

  it('JSSlot has loop', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      children: [
        {
          componentName: 'SlotComponent',
          id: 'node_k8bnubvz',
          props: {
            mobileSlot: {
              type: 'JSSlot',
              title: 'mobile容器',
              name: 'mobileSlot',
              value: [
                {
                  condition: true,
                  hidden: false,
                  children: [
                    {
                      condition: true,
                      hidden: false,
                      loopArgs: ['item', 'index'],
                      isLocked: false,
                      conditionGroup: '',
                      componentName: 'Text',
                      id: 'node_ocl1ao1o7w4',
                      title: '',
                      props: {
                        maxLine: 0,
                        showTitle: false,
                        className: 'text_l1ao7pfb',
                        behavior: 'NORMAL',
                        content: '这是一个低代码业务组件~',
                        __style__:
                          ':root {\n font-size: 14px;\n color: #666;\n}',
                        fieldId: 'text_l1ao7lvp',
                      },
                    },
                  ],
                  loop: {
                    type: 'JSExpression',
                    value: 'this.state.content',
                  },
                  loopArgs: ['item', 'index'],
                  isLocked: false,
                  conditionGroup: '',
                  componentName: 'Div',
                  id: 'node_ocl1ao1o7w3',
                  title: '',
                  props: {
                    useFieldIdAsDomId: false,
                    customClassName: '',
                    className: 'div_l1ao7pfc',
                    behavior: 'NORMAL',
                    __style__:
                      ':root {\n padding: 12px;\n background: #f2f2f2;\n border: 1px solid #ddd;\n}',
                    fieldId: 'div_l1ao7lvq',
                  },
                },
              ],
            },
          },
        },
      ],
      state: {
        content: {
          type: 'JSExpression',
          value: '[{}, {}, {}]',
        },
      },
    }

    const { all } = await getComp(schema)
    const divs = all('.div_l1ao7pfc')
    expect(divs).toHaveLength(3)
    divs.forEach((div) => {
      expect(div.children).toHaveLength(1)
      expect(div.firstElementChild!.className).toBe('text_l1ao7pfb')
      expect(div.textContent).toBe('这是一个低代码业务组件~')
    })
  })
})

describe('designMode', () => {
  it('designMode:default', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      children: [
        {
          componentName: 'Div',
          props: {
            className: 'div-ut',
            children: [
              {
                componentName: 'Div',
                visible: true,
                props: {
                  className: 'div-ut-children',
                },
              },
            ],
          },
        },
      ],
    }

    const { all } = await getComp(schema)
    const outer = all('.div-ut')
    expect(outer).toHaveLength(1)
    const inner = all('.div-ut > .div-ut-children')
    expect(inner).toHaveLength(1)
    expect(inner[0].children).toHaveLength(0)
  })
  it('designMode:design', async () => {
    const schema = {
      componentName: 'Page',
      props: {},
      children: [
        {
          componentName: 'Div',
          id: '0',
          props: {
            className: 'div-ut',
            children: [
              {
                componentName: 'Div',
                id: 'hiddenId',
                hidden: true,
                props: {
                  className: 'div-ut-children',
                },
              },
            ],
          },
        },
      ],
    }

    const { all } = await getComp(schema, {
      designMode: 'design',
      getNode: (id) => {
        if (id === 'hiddenId') {
          return {
            export() {
              return {
                hidden: true,
              }
            },
          }
        }
      },
    })
    expect(all('.div-ut')).toHaveLength(1)
    expect(all('.div-ut-children')).toHaveLength(0)
  })
})

describe('error placeholders', () => {
  it('renders an English message for an invalid root schema', async () => {
    const { component } = await getComp({ componentName: 'Unknown', props: {} })
    expect(component.container.textContent).toBe('Invalid schema structure')
  })

  it('renders an English fault placeholder when a component throws', async () => {
    const Broken = () => {
      throw new Error('boom')
    }
    const { component } = await getComp(
      {
        componentName: 'Page',
        props: {},
        children: [{ componentName: 'Broken', props: {} }],
      },
      { components: { ...components, Broken } },
    )
    expect(component.container.textContent).toContain(
      'failed to render, see the console log',
    )
  })
})

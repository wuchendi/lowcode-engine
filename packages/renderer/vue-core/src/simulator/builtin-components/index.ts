import { defineComponent } from 'vue'
import type { VueComponent } from '../../adapter'
import { getAdapter } from '../../adapter'

function withMetadata<T extends object>(component: T, metadata: object): T {
  return Object.assign(component, metadata)
}

/** Text leaf: renders only its default slot. */
export const Leaf = withMetadata(
  defineComponent({
    name: 'Leaf',
    setup(_props, { slots }) {
      const { h, PassThrough } = getAdapter()
      return () => h(PassThrough as VueComponent, null, slots)
    },
  }),
  {
    displayName: 'Leaf',
    componentMetadata: {
      componentName: 'Leaf',
      configure: {
        props: [{ name: 'children', setter: 'StringSetter' }],
        supports: false,
      },
    },
  },
)

export const Page = withMetadata(
  defineComponent({
    name: 'Page',
    setup(_props, { slots }) {
      return () => getAdapter().h('div', { class: 'lc-page' }, slots)
    },
  }),
  {
    displayName: 'Page',
    componentMetadata: {
      componentName: 'Page',
      configure: {
        supports: { style: true, className: true },
        component: { isContainer: true, disableBehaviors: '*' },
      },
    },
  },
)

export const Slot = withMetadata(
  defineComponent({
    // `Slot` is a reserved tag name for Vue 2
    name: 'LcSlot',
    setup(_props, { slots }) {
      return () => getAdapter().h('div', { class: 'lc-container' }, slots)
    },
  }),
  {
    displayName: 'Slot',
    componentMetadata: {
      componentName: 'Slot',
      configure: {
        props: [
          {
            name: '___title',
            title: { type: 'i18n', 'zh-CN': '插槽标题', 'en-US': 'Slot Title' },
            setter: 'StringSetter',
            defaultValue: {
              type: 'i18n',
              'zh-CN': '插槽容器',
              'en-US': 'Slot Container',
            },
          },
          {
            name: '___params',
            title: {
              type: 'i18n',
              'zh-CN': '插槽入参',
              'en-US': 'Slot Params',
            },
            setter: {
              componentName: 'ArraySetter',
              props: {
                itemSetter: {
                  componentName: 'StringSetter',
                  props: {
                    placeholder: {
                      type: 'i18n',
                      'zh-CN': '参数名称',
                      'en-US': 'Argument Name',
                    },
                  },
                },
              },
            },
          },
        ],
        component: { isContainer: true, disableBehaviors: '*' },
        supports: false,
      },
    },
  },
)

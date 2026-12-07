import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (upload); see https://element.eleme.cn/#/zh-CN/component/upload
const meta = {
  componentName: 'ElUpload',
  title: {
    type: 'i18n',
    'zh-CN': '上传',
    'en-US': 'Upload',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过点击或者拖拽上传文件',
    'en-US': 'Upload files by clicking or drag-and-drop',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/upload',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '必选参数',
            'en-US': 'Request URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '必选参数，上传的地址',
            'en-US': 'required, request URL',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'headers',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传的请求头部',
            'en-US': 'Request headers',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置上传的请求头部',
            'en-US': 'request headers',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持多选文件',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持多选文件',
            'en-US': 'whether uploading multiple files is permitted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传时附带的额外参数',
            'en-US': 'Additions options of request',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传时附带的额外参数',
            'en-US': 'additions options of request',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传的文件字段名',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传的文件字段名',
            'en-US': 'key name for uploaded file',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'file',
      },
      {
        name: 'withCredentials',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'withCredentials',
            'en-US': 'Whether cookies are sent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持发送 cookie 凭证信息',
            'en-US': 'whether cookies are sent',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showFileList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示已上传文件列表',
            'en-US': 'showFileList',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示已上传文件列表',
            'en-US': 'whether to show the uploaded file list',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'drag',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽上传',
            'en-US': 'drag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用拖拽上传',
            'en-US': 'whether to activate drag and drop mode',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'accept',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '接受上传的文件类型',
            'en-US': 'Accepted file types',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '接受上传的文件类型（thumbnail-mode 模式下此参数无效）',
            'en-US':
              'accepted file types, will not work when thumbnail-mode is true',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'onPreview',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'onPreview',
            'en-US': 'onPreview',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击文件列表中已上传的文件时的钩子',
            'en-US': 'hook function when clicking the uploaded files',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onRemove',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件列表移除文件时的钩子',
            'en-US': 'onRemove',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件列表移除文件时的钩子',
            'en-US': 'hook function when files are removed',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onSuccess',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件上传成功时的钩子',
            'en-US': 'onSuccess',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件上传成功时的钩子',
            'en-US': 'hook function when uploaded successfully',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件上传失败时的钩子',
            'en-US': 'onError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件上传失败时的钩子',
            'en-US': 'hook function when some errors occurs',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onProgress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件上传时的钩子',
            'en-US': 'onProgress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件上传时的钩子',
            'en-US': 'hook function when some progress occurs',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件状态改变时的钩子',
            'en-US': 'onChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '文件状态改变时的钩子，添加文件、上传成功和上传失败时都会被调用',
            'en-US':
              'hook function when select file or upload file success or upload file fail',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'beforeUpload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传文件之前的钩子',
            'en-US': 'beforeUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '上传文件之前的钩子，参数为上传的文件，若返回 false 或者返回 Promise 且被 reject，则停止上传。',
            'en-US':
              'hook function before uploading with the file to be uploaded as its parameter. If false is returned or a Promise is returned and then is rejected, uploading will be aborted',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'beforeRemove',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '删除文件之前的钩子',
            'en-US': 'beforeRemove',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '删除文件之前的钩子，参数为上传的文件和文件列表，若返回 false 或者返回 Promise 且被 reject，则停止删除。',
            'en-US':
              'hook function before removing a file with the file and file list as its parameters. If false is returned or a Promise is returned and then is rejected, removing will be aborted.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'listType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件列表的类型',
            'en-US': 'Type of fileList',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件列表的类型',
            'en-US': 'type of fileList',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'text',
                value: 'text',
              },
              {
                title: 'picture',
                value: 'picture',
              },
              {
                title: 'picture-card',
                value: 'picture-card',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'text',
      },
      {
        name: 'autoUpload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在选取文件后立即进行上传',
            'en-US': 'autoUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在选取文件后立即进行上传',
            'en-US': 'whether to auto upload file',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'fileList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传的文件列表',
            'en-US': 'Default uploaded files',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "上传的文件列表, 例如: [{name: 'food.jpg', url: 'https://xxx.cdn.com/xxx.jpg'}]",
            'en-US':
              "default uploaded files, e.g. [{name: 'food.jpg', url: 'https://xxx.cdn.com/xxx.jpg'}]",
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  name: 'food.jpg',
                  url: '#',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'name',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文件名',
                          'en-US': 'Name',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'url',
                        title: {
                          type: 'i18n',
                          'zh-CN': '地址',
                          'en-US': 'URL',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'httpRequest',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '覆盖默认的上传行为',
            'en-US': 'Override default xhr behavior',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '覆盖默认的上传行为，可以自定义上传的实现',
            'en-US':
              "override default xhr behavior, allowing you to implement your own upload-file's request",
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether to disable upload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether to disable upload',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'limit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大允许上传个数',
            'en-US': 'limit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大允许上传个数',
            'en-US': 'maximum number of uploads allowed',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'onExceed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文件超出个数限制时的钩子',
            'en-US': 'onExceed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文件超出个数限制时的钩子',
            'en-US': 'hook function when limit is exceeded',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '触发文件选择框的内容',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '触发文件选择框的内容',
            'en-US': 'content which triggers file dialog',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'tip',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示说明文字',
            'en-US': 'Content of tips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示说明文字',
            'en-US': 'content of tips',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '上传',
        'en-US': 'Upload',
      },
      screenshot: './screenshots/upload.webp',
      schema: {
        componentName: 'ElUpload',
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '点击上传',
          },
        ],
        props: {
          action: '#',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta

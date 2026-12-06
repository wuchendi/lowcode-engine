import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (upload); see https://element-plus.org/zh-CN/component/upload.html
const meta = {
  componentName: 'ElUpload',
  title: {
    type: 'i18n',
    'zh-CN': '上传',
    'en-US': 'Upload',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过点击或者拖拽上传文件。',
    'en-US': 'Upload files by clicking or drag-and-drop.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/upload.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'action',
            'en-US': 'Request URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'request URL.',
            'en-US': 'request URL.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: '#',
      },
      {
        name: 'headers',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'headers',
            'en-US': 'Request headers',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'request headers.',
            'en-US': 'request headers.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'method',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'method',
            'en-US': 'Upload request method',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set upload request method.',
            'en-US': 'set upload request method.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'post',
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'multiple',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether uploading multiple files is permitted.',
            'en-US': 'whether uploading multiple files is permitted.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'data',
            'en-US': 'Additions options of request',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'additions options of request. support Awaitable data and Function since v2.3.13.',
            'en-US':
              'additions options of request. support Awaitable data and Function since v2.3.13.',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'key name for uploaded file.',
            'en-US': 'key name for uploaded file.',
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
            'zh-CN': 'whether cookies are sent.',
            'en-US': 'whether cookies are sent.',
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
            'zh-CN': 'showFileList',
            'en-US': 'showFileList',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show the uploaded file list.',
            'en-US': 'whether to show the uploaded file list.',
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
            'zh-CN': 'drag',
            'en-US': 'drag',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to activate drag and drop mode.',
            'en-US': 'whether to activate drag and drop mode.',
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
            'zh-CN': 'accept',
            'en-US': 'Accepted file types',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'accepted file types, will not work when thumbnail-mode === true.',
            'en-US':
              'accepted file types, will not work when thumbnail-mode === true.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'crossorigin',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'crossorigin',
            'en-US': 'Native attribute crossorigin',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'native attribute crossorigin.',
            'en-US': 'native attribute crossorigin.',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'anonymous',
                value: 'anonymous',
              },
              {
                title: 'use-credentials',
                value: 'use-credentials',
              },
            ],
          },
        },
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
            'zh-CN': 'hook function when clicking the uploaded files.',
            'en-US': 'hook function when clicking the uploaded files.',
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
            'zh-CN': 'onRemove',
            'en-US': 'onRemove',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'hook function when files are removed.',
            'en-US': 'hook function when files are removed.',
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
            'zh-CN': 'onSuccess',
            'en-US': 'onSuccess',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'hook function when uploaded successfully.',
            'en-US': 'hook function when uploaded successfully.',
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
            'zh-CN': 'onError',
            'en-US': 'onError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'hook function when some errors occurs.',
            'en-US': 'hook function when some errors occurs.',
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
            'zh-CN': 'onProgress',
            'en-US': 'onProgress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'hook function when some progress occurs.',
            'en-US': 'hook function when some progress occurs.',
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
            'zh-CN': 'onChange',
            'en-US': 'onChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'hook function when select file or upload file success or upload file fail.',
            'en-US':
              'hook function when select file or upload file success or upload file fail.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'onExceed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'onExceed',
            'en-US': 'onExceed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'hook function when limit is exceeded.',
            'en-US': 'hook function when limit is exceeded.',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'beforeUpload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'beforeUpload',
            'en-US': 'beforeUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'hook function before uploading with the file to be uploaded as its parameter. If false is returned or a Promise is returned and then is rejected, uploading will be aborted.',
            'en-US':
              'hook function before uploading with the file to be uploaded as its parameter. If false is returned or a Promise is returned and then is rejected, uploading will be aborted.',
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
            'zh-CN': 'beforeRemove',
            'en-US': 'beforeRemove',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'hook function before removing a file with the file and file list as its parameters. If false is returned or a Promise is returned and then is rejected, removing will be aborted.',
            'en-US':
              'hook function before removing a file with the file and file list as its parameters. If false is returned or a Promise is returned and then is rejected, removing will be aborted.',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:file-list',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model:file-list',
            'en-US': 'Default uploaded files',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'default uploaded files.',
            'en-US': 'default uploaded files.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'listType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'listType',
            'en-US': 'Type of file list',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'type of file list.',
            'en-US': 'type of file list.',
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
            'zh-CN': 'autoUpload',
            'en-US': 'autoUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to auto upload file.',
            'en-US': 'whether to auto upload file.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'httpRequest',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'httpRequest',
            'en-US': 'Override default xhr behavior',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "override default xhr behavior, allowing you to implement your own upload-file's request.",
            'en-US':
              "override default xhr behavior, allowing you to implement your own upload-file's request.",
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
        defaultValue: 'ajaxUpload see',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'Whether to disable upload',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to disable upload.',
            'en-US': 'whether to disable upload.',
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
            'zh-CN': 'limit',
            'en-US': 'limit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'maximum number of uploads allowed.',
            'en-US': 'maximum number of uploads allowed.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'directory',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'directory',
            'en-US': 'directory',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'whether to support uploading directory. After enabling it, only folders can be selected, and after selecting a folder, the files within the folder will be flattened.',
            'en-US':
              'whether to support uploading directory. After enabling it, only folders can be selected, and after selecting a folder, the files within the folder will be flattened.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'trigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'trigger',
            'en-US': 'trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content which triggers file dialog.',
            'en-US': 'content which triggers file dialog.',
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
            'zh-CN': 'tip',
            'en-US': 'Content of tips',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content of tips.',
            'en-US': 'content of tips.',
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
        name: 'file',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'file',
            'en-US': 'Content of thumbnail template',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content of thumbnail template.',
            'en-US': 'content of thumbnail template.',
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
        props: {},
        children: '上传',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta

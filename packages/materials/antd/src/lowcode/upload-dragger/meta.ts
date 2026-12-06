import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (upload); see https://ant.design/components/upload-cn
const meta = {
  componentName: 'Upload.Dragger',
  title: {
    type: 'i18n',
    'zh-CN': '上传 Dragger',
    'en-US': 'Upload Dragger',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://ant.design/components/upload-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '拖拽区域的高度',
            'en-US': 'Drop area height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '拖拽区域的高度',
            'en-US': 'Drop area height',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'accept',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '接受上传的文件类型',
            'en-US': 'accept',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '接受上传的文件类型，详见 input accept Attribute',
            'en-US':
              'File types that can be accepted. See input accept Attribute',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传的地址',
            'en-US': 'Uploading URL',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传的地址',
            'en-US': 'Uploading URL',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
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
            'zh-CN': '上传文件之前的钩子',
            'en-US': 'beforeUpload',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '上传文件之前的钩子，参数为上传的文件，若返回 false 则停止上传。支持返回一个 Promise 对象，Promise 对象 reject 时则停止上传，resolve 时开始上传（ resolve 传入 File 或 Blob 对象则上传 resolve 传入对象）；也可以返回 Upload.LIST_IGNORE，此时列表中将不展示此文件。 **注意：IE9 不支持该方法**',
            'en-US':
              'Hook function which will be executed before uploading. Uploading will be stopped with false or a rejected Promise returned. When returned value is Upload.LIST_IGNORE, the list of files that have been uploaded will ignore it. **Warning：this function is not supported in IE9**',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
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
        name: 'customRequest',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '通过覆盖默认的上传行为',
            'en-US': 'customRequest',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '通过覆盖默认的上传行为，可以自定义自己的上传实现',
            'en-US':
              'Override for the default xhr behavior allowing for additional customization and the ability to implement your own XMLHttpRequest',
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
        name: 'data',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'data',
            'en-US': 'data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传所需额外参数或返回上传额外参数的方法',
            'en-US':
              'Uploading extra params or function which can return uploading extra params',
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
        name: 'defaultFileList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认已经上传的文件列表',
            'en-US': 'defaultFileList',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认已经上传的文件列表',
            'en-US': 'Default list of files that have been uploaded',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'directory',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持上传文件夹',
            'en-US': 'Support upload whole directory',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持上传文件夹（caniuse）',
            'en-US': 'Support upload whole directory (caniuse)',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable upload button',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否禁用。对于自定义 Upload children 时，请同时将 disabled 属性传给 child node，以确保禁用状态的渲染效果保持一致',
            'en-US':
              'Disable upload button. When customizing Upload children, please pass the disabled attribute to the child node at the same time to ensure the disabled rendering effect is consistent.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'fileList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '已经上传的文件列表',
            'en-US': 'fileList',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '已经上传的文件列表（受控），使用此参数时，如果遇到 onChange 只调用一次的问题，请参考 #2423',
            'en-US':
              'List of files that have been uploaded (controlled). Here is a common issue #2423 when using it',
          },
        },
        setter: 'JsonSetter',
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
            'zh-CN': '设置上传的请求头部，IE10 以上有效',
            'en-US': 'Set request headers, valid above IE10',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'iconRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义显示 icon',
            'en-US': 'Custom show icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义显示 icon',
            'en-US': 'Custom show icon',
          },
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'isImageUrl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义缩略图是否使用 &lt',
            'en-US': 'Customize if render &lt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义缩略图是否使用 &lt;img /> 标签进行显示',
            'en-US': 'Customize if render &lt;img /> in thumbnail',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义上传列表项',
            'en-US': 'Custom item of uploadList',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义上传列表项',
            'en-US': 'Custom item of uploadList',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'listType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上传列表的内建样式',
            'en-US': 'Built-in stylesheets',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '上传列表的内建样式，支持四种基本样式 text, picture, picture-card 和 picture-circle',
            'en-US':
              'Built-in stylesheets, support for four types: text, picture, picture-card or picture-circle',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'text',
      },
      {
        name: 'maxCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '限制上传数量',
            'en-US': 'maxCount',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '限制上传数量。当为 1 时，始终用最新上传的文件代替当前文件',
            'en-US':
              'Limit the number of uploaded files. Will replace current one when maxCount is 1',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'method',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'method',
            'en-US': 'method',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传请求的 http method',
            'en-US': 'The http method of upload request',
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
            'zh-CN': '是否支持多选文件',
            'en-US': 'multiple',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否支持多选文件，ie10+ 支持。开启后按住 ctrl 可选择多个文件',
            'en-US':
              'Whether to support selected multiple files. IE10+ supported. You can select multiple files with CTRL holding down while multiple is set to be true',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '发到后台的文件参数名',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '发到后台的文件参数名',
            'en-US': 'The name of uploading file',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'file',
      },
      {
        name: 'openFileDialogOnClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击打开文件对话框',
            'en-US': 'Click open file dialog',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击打开文件对话框',
            'en-US': 'Click open file dialog',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'pastable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否支持粘贴文件',
            'en-US': 'Support paste file',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否支持粘贴文件',
            'en-US': 'Support paste file',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'previewFile',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义文件预览逻辑',
            'en-US': 'Customize preview file logic',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义文件预览逻辑',
            'en-US': 'Customize preview file logic',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'progress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义进度条样式',
            'en-US': 'Custom progress bar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义进度条样式',
            'en-US': 'Custom progress bar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showUploadList',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示文件列表',
            'en-US': 'showUploadList',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否展示文件列表, 可设为一个对象，用于单独设定 extra(5.20.0+), showPreviewIcon, showRemoveIcon, showDownloadIcon, removeIcon 和 downloadIcon',
            'en-US':
              'Whether to show default upload list, could be an object to specify extra, showPreviewIcon, showRemoveIcon, showDownloadIcon, removeIcon and downloadIcon individually',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'withCredentials',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'withCredentials',
            'en-US': 'withCredentials',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上传请求时是否携带 cookie',
            'en-US': 'The ajax upload with cookie sent',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN':
              '上传文件改变时的回调，上传每个阶段都会触发该事件。详见 onChange',
            'en-US':
              'A callback function, can be executed when uploading state is changing. It will trigger by every uploading phase. see onChange',
          },
          template:
            "onChange(...args) {\n  // A callback function, can be executed when uploading state is changing. It will trigger by every uploading phase. see onChange\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onDrop',
          description: {
            type: 'i18n',
            'zh-CN': '当文件被拖入上传区域时执行的回调功能',
            'en-US':
              'A callback function executed when files are dragged and dropped into the upload area',
          },
          template:
            "onDrop(...args) {\n  // A callback function executed when files are dragged and dropped into the upload area\n  console.log('onDrop', ...args)\n}",
        },
        {
          name: 'onDownload',
          description: {
            type: 'i18n',
            'zh-CN':
              '点击下载文件时的回调，如果没有指定，则默认跳转到文件 url 对应的标签页',
            'en-US':
              'Click the method to download the file, pass the method to perform the method logic, and do not pass the default jump to the new TAB',
          },
          template:
            "onDownload(...args) {\n  // Click the method to download the file, pass the method to perform the method logic, and do not pass the default jump to the new TAB\n  console.log('onDownload', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '焦点进入 Upload 组件时的回调',
            'en-US': 'Called when focus enters the Upload component',
          },
          template:
            "onFocus(...args) {\n  // Called when focus enters the Upload component\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onPreview',
          description: {
            type: 'i18n',
            'zh-CN': '点击文件链接或预览图标时的回调',
            'en-US':
              'A callback function, will be executed when the file link or preview icon is clicked',
          },
          template:
            "onPreview(...args) {\n  // A callback function, will be executed when the file link or preview icon is clicked\n  console.log('onPreview', ...args)\n}",
        },
        {
          name: 'onRemove',
          description: {
            type: 'i18n',
            'zh-CN':
              '点击移除文件时的回调，返回值为 false 时不移除。支持返回一个 Promise 对象，Promise 对象 resolve(false) 或 reject 时不移除',
            'en-US':
              'A callback function, will be executed when removing file button is clicked, remove event will be prevented when the return value is false or a Promise which resolve(false) or reject',
          },
          template:
            "onRemove(...args) {\n  // A callback function, will be executed when removing file button is clicked, remove event will be prevented when the return value is false or a Promise which resolve(false) or reject\n  console.log('onRemove', ...args)\n}",
        },
      ],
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
        'zh-CN': '上传 Dragger',
        'en-US': 'Upload Dragger',
      },
      screenshot: './screenshots/upload-dragger.webp',
      schema: {
        componentName: 'Upload.Dragger',
        children: [
          {
            componentName: 'Icon',
            props: {
              type: 'InboxOutlined',
              style: {
                fontSize: '48px',
                color: '#1677ff',
              },
            },
          },
          {
            componentName: 'Typography.Paragraph',
            props: {},
            children: '点击或拖拽文件到此区域上传',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta

# 常见问题

## 设计器

### 设计器页面是空白的，没有报错 {#blank}

`container` 没有高度。引擎填满容器，不会自己撑开。给它设置高度，例如 `height: 100vh`。

### 画布一直是空的

看控制台和网络面板：

- 有 404：`simulatorUrl` 或物料的地址不对。
- 有 `The simulator bundle did not connect to the designer`：地址能打开，但不是渲染器的脚本，常见的是服务器对不存在的文件返回了首页。
- 有 `Invalid hook call`：页面上有两份 React，见[下一条](#two-reacts)。
- 什么都没有：没有打开页面。`importSchema()` 的 `componentsTree` 里至少要有一个页面。

加载的顺序见[画布](/design/canvas#加载的顺序)。

### 报错 Invalid hook call，或者 Vue 的组件不更新 {#two-reacts}

页面上有两份 React 或 Vue：一份打进了你的包，另一份是引擎和物料从 `window` 上读的。构建时用 [`globals()`](/start/quick-start#准备运行时文件) 让 `import` 读取页面上的那一份。

### Vite 开发服务器报错 does not provide an export

`globals()` 只在构建时有效。用 `vite build --watch` 加 `vite preview`，见[搭建自己的设计器](/start/quick-start#运行)。

### 能放两个设计器吗

可以。每次 `createEngine()` 得到的引擎互相独立，快捷键由最后操作过的那个响应。离开页面时调用 `engine.dispose()`。

### 能用 Vue 写插件面板吗

面板的内容要是 React 组件。可以在里面挂载一个 Vue 应用，卸载时一起销毁，但引擎没有提供封装。

### 能把 React 页面转成 Vue 页面吗

不能。schema 的格式相同，但组件名、属性和页面代码都不同。开始之前先[选好画布](/start/introduction#三种画布)。

## 搭页面

### 条件设置了 false，画布上还是显示

引擎的 `enableCondition` 默认是关闭的，画布不判断条件，这样隐藏的组件也能选中。预览和线上会判断。要在画布里看到效果，把它[打开](/api/config)。

### 在大纲树里隐藏了，预览时还在

大纲树的隐藏只影响画布，用来临时挪开挡住视线的组件，例如弹窗。线上不显示要设置“是否渲染”。

### 属性面板显示有默认值，组件却没有收到

面板里的默认值只是提示，不会写进 schema。拖进来就要有的值，写在组件描述的 [`snippets`](/materials/meta#默认值) 里。

### 源码面板不让保存

用了不支持的语法，面板上方会说明是哪一处。最常见的是：

- `const page = usePage()` 没有解构；
- React 用了 `useMemo`、`useRef`，或者写了两个 `useState`；
- 写了 JSX 或 TypeScript。

支持的写法见 [React](/page-code/react) 和 [Vue](/page-code/vue)。为什么有限制，见[渲染和出码](/design/render#源码面板为什么只支持一部分语法)。

### 改了 schema 里的方法，源码面板没有变

页面还存着源码 `meta.originCode`，面板显示的是它。用程序修改 `state` 或 `methods` 时，同时删掉 `originCode`，见[页面和低代码组件](/protocol/root#meta)。

### 撤销之后，画布里的计数归零了

撤销会重新显示整个页面，运行时的状态回到初始值。保存的内容不受影响。

### 数据请求成功，页面上没有数据

- 接口包了一层，要用 `dataHandler` [取出来](/guide/data-source#接口的格式和页面要的不一样)。
- 返回之前是 `undefined`，表达式要写成 `this.state.users || []`。
- 请求被跨域拦截，看浏览器控制台。

## 物料

### 组件库面板是空的

- 自己调用 `material.setAssets()` 时没有写 [`sort`](/materials/assets#sort)。
- 组件描述里没有 `snippets`，这样的组件不会列出来。
- 没有安装 `@cdlab996/lowcode-plugin-components-pane`。

### 组件库里有，拖进画布显示 component not found

描述加载了，组件没有加载。检查资产包的 [`library`](/materials/assets#packages)：它要和脚本放在 `window` 上的名字相同。在控制台选中画布的 iframe，输入 `window.你的library` 就能看到。

### `start()` 之前调用 setAssets 报错或者不生效

物料要在插件的 `setup` 里加载，或者等 `engine.start()` 完成之后。

### 组件拖进去之后选不中

组件没有输出元素，或者内容显示在别的地方，例如弹窗显示在 `body` 里。没有内容时让组件输出一个占位的元素；弹窗在描述里写 [`isModal`](/materials/meta#放置规则)。

### 能直接用 npm 上的组件库吗

画布和渲染需要浏览器脚本和组件描述。用[构建器](/materials/builder)写一个入口重新导出，再为要用的组件写描述。出码时会从原来的包导入。

### Fusion 的组件能用吗

不能。`@alifd/next` 依赖 React 19 已经删掉的接口，见[从官方 1.x 迁移](/migration/from-1x#组件)。

## 插件

### 面板里的内容不更新

- 组件没有用 `observer` 包起来，或者 `observer` 不是从 `@cdlab996/lowcode-engine` 导入的。
- 读取的是 `document.nodesMap`，它变化时不会通知。从 `document.root` 遍历 `children`。

### useEngine() 报错

它只能用在工作台里的组件。`Modal.confirm()` 弹出的内容不在里面，改用 `Modal` 组件，或者在外面取得引擎再传进去。

### 插件没有执行，也没有明显的错误

看控制台。`setup` 抛出错误时，这个插件和依赖它的插件会被移除，设计器继续运行。少了依赖的插件时，`engine.start()` 会直接失败，并说明缺的是哪个。

### 代码编辑器打不开

源码面板、函数和 JSON 的设置器用 Monaco。引擎不知道从哪里加载它，要先调用 `setMonacoLoader()`，见[插件](/extend/plugins#现成的插件)。

### 快捷键在输入框里也触发了

`hotkey.bind()` 不区分焦点在哪里。不想在输入时触发，就在函数里判断 `event.target`，见[事件、命令和快捷键](/api/events)。

## 保存、渲染和出码

### 保存之后，条件都变成了 true

用了 `project.exportSchema()` 的默认参数，它导出的是给画布用的内容。保存时写 `exportSchema(TransformStage.Save)`。

### 线上报错 unsafe-eval

网站的内容安全策略不允许执行字符串里的代码，渲染器离不开它。可以放开 `unsafe-eval`，或者改用[出码](/run/codegen)。

### 可以让用户提交 schema 再渲染吗

不可以直接渲染。能写 schema 的人就能在页面里执行任何代码，拿到登录信息。只渲染自己平台里有权限的人保存的内容，或者放在另一个域名的 iframe 里。

### 项目的 css 和 dataSource 没有效果

它们写在项目这一层时只保存，不生效。写到页面里，见[项目](/protocol/project)。

### 出码之后还能回到设计器吗

不能。生成的代码改过之后，没有办法变回 schema。[原因](/design/render#出码为什么是单向的)。

### 出码成 React 后，方法里的 this 是 undefined

方法里又写了普通函数，例如 `forEach(function () { this.add() })`。内层改成箭头函数，见[表达式、函数和插槽](/protocol/values#jsfunction)。

### 能用在商业产品里吗

许可证是 AGPL-3.0。修改引擎并通过网络提供服务，要公开修改后的源码。不确定时先问法务。

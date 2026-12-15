# @cdlab996/lowcode-plugin-inject

LowCode Engine designer plugin: inject local materials, setters and plugins for debugging; also exports injectAssets.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-inject
```

Peer dependencies: `antd` (`^6.7.2`), `react` (`^19.3.1`),
`@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`,
`@cdlab996/lowcode-utils`.

## Usage

Register the plugin (default export, plugin name `LowcodePluginInjectAlt`)
before the plugins it may replace: it wraps `plugins.register`, so a plugin
registered later is swapped for an injected plugin of the same name.

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import Inject, { injectAssets } from '@cdlab996/lowcode-plugin-inject'

// option: { injectServerHost } (default 127.0.0.1)
const engine = createEngine({
  container,
  plugins: [Inject, ...plugins],
})
const assets = await injectAssets(defaultAssets) // adds the injected materials
```

Injection is active only when the page URL has `?debug` or the page defines
`window.injectConfig`. The resource list comes from
`http://<injectServerHost>:8899/apis/injectInfo` (JSONP) or, with
`window.injectConfig = { type: 'custom', injects: [...] }`, from the page.
Injected plugins and setters are registered on init.

Injected resources follow the package naming `@cdlab996/lowcode-<type>-<name>`
(e.g. `@cdlab996/lowcode-plugin-foo`, `@cdlab996/lowcode-vs-color`). A URL in
the resource list is taken as type `<type>` when it carries the query
`name=@cdlab996/lowcode-<type>-`; a list item or registered resource with a
`type` field is matched by that field instead, and a registered resource
without one by its `name` prefix.

Other exports: `injectComponents`, `filterPackages` (both no-ops without
injection) and `getInjectedPlugin`.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)

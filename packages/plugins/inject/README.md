# @cdlab996/lowcode-plugin-inject

Injects local materials, setters and plugins into a LowCode Engine designer,
for debugging.

## Install

```bash
pnpm add @cdlab996/lowcode-plugin-inject
```

Peer dependencies: `antd` (`^6.7.2`), `react` (`^19.3.1`),
`@cdlab996/lowcode-engine`, `@cdlab996/lowcode-types`.

## Usage

```ts
import { createEngine } from '@cdlab996/lowcode-engine'
import { injectAssets, injectPlugins } from '@cdlab996/lowcode-plugin-inject'

const engine = createEngine({
  container,
  // second argument: { injectServerHost } (default 127.0.0.1)
  plugins: await injectPlugins(plugins),
})
const assets = await injectAssets(defaultAssets) // adds the injected materials
```

`injectPlugins` puts an injected plugin in the place of the one with the same
name, with the options of that one, and the others at the end, followed by a
plugin that registers the injected setters.

Injection is active only when the page URL has `?debug` or the page defines
`window.injectConfig`. The resource list comes from
`http://<injectServerHost>:8899/apis/injectInfo` (JSONP) or, with
`window.injectConfig = { type: 'custom', injects: [...] }`, from the page.

Injected resources follow the package naming `@cdlab996/lowcode-<type>-<name>`
(e.g. `@cdlab996/lowcode-plugin-foo`, `@cdlab996/lowcode-vs-color`). A URL in
the resource list is taken as type `<type>` when it carries the query
`name=@cdlab996/lowcode-<type>-`; a list item or registered resource with a
`type` field is matched by that field instead, and a registered resource
without one by its `name` prefix.

Other exports: `injectComponents` and `filterPackages`, both no-ops without
injection.

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)

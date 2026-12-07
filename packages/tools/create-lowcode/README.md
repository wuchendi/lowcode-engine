# @cdlab996/create-lowcode

Creates a LowCode Engine material project for Vue 2.7 or Vue 3, built with
[`@cdlab996/lowcode-material-builder`](../material-builder).

```bash
pnpm create @cdlab996/lowcode my-materials
# or: npm create @cdlab996/lowcode@latest my-materials
```

The package has no exports; its bin is `create-lowcode`.

## Usage

```text
Usage: create-lowcode [dir] [--vue 2|3] [--force]

Creates a LowCode Engine material project.

  --vue 2|3   Vue version (2 = Vue 2.7)
  --force     Empty the directory if it is not empty
```

`-h` / `--help` prints it. In a terminal, an omitted directory or Vue
version is asked (defaults `lowcode-materials` and `3`), and a non-empty
directory asks before its files are removed. Without a terminal, the
defaults apply and a non-empty directory needs `--force`. The package name
is the directory name.

The project contains an example `XButton` component (SFC) with its meta, a
Vite config declaring the material options, Biome and `vue-tsc`
(`build`, `dev`, `lint` and `lint:type` scripts). Vue 2.7 projects compile
SFCs with `@vitejs/plugin-vue2` and ship a `pnpm-workspace.yaml` that allows
esbuild's install script.

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)

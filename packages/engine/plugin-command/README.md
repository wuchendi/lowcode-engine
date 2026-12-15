# @cdlab996/lowcode-plugin-command

Built-in commands of the LowCode Engine: `nodeCommands` (`node:add`,
`node:move`, `node:remove`, `node:update`, `node:updateProps`,
`node:removeProps`) and
`historyCommands` (`history:undo`, `history:redo`). The engine registers both
plugins at startup, so applications do not install them themselves.

```bash
pnpm add @cdlab996/lowcode-plugin-command
```

No peer dependencies.

## Entries

- `.`: `nodeCommands`, `historyCommands`

Part of [lowcode-engine](https://github.com/wuchendi/lowcode-engine).

## License

[AGPL-3.0](https://github.com/wuchendi/lowcode-engine/blob/main/LICENSE)

# 20261203-1100-designer-ui-antd Designer UI from Fusion to Ant Design 6

- **status**: completed
- **priority**: P2
- **owner**: claude/session-20261203
- **createdAt**: 2026-12-03 11:00

## Description

Rewrite the designer-side UI on Ant Design 6 (with Tailwind for layout and
styles, task 20261203-1030-tailwind) and remove Fusion (`@alifd/next`,
`@alifd/theme-lowcode-light`) from the designers:

- engine UI (skeleton, panels, settings pane, title / tip, context menu,
  outline pane), the setters and binding panels (engine-ext-vue), the
  official and our plugins, the two app shells (about 80 files);
- component by component; Fusion (`next-`) and antd (`ant-`) load side by
  side meanwhile, each step checked by the E2E checks of both designers;
- the page global becomes `window.antd` (UMD `dist/antd.min.js`) instead of
  `window.Next`: the engine bundle, the plugins, the setters and the
  designers' globals maps change with it;
- theme: antd tokens mapped to the engine's CSS variables, antd's styles in
  a cascade layer ordered with Tailwind's;
- the React renderer's Fusion `ConfigProvider` goes with the Fusion
  materials (task 20261203-1100-antd-materials).

Main API differences: Fusion `Icon type` -> `@ant-design/icons`, `Dialog` ->
`Modal` (`visible` -> `open`, footer), `Select` `dataSource` -> `options`,
`Balloon` -> `Tooltip` / `Popover`, `NumberPicker` -> `InputNumber`,
`Collapse` / `Tabs` / `Menu` -> `items`, `Message` -> `message` / `App`.

## ActiveForm

Moving the designer UI to Ant Design 6

## Dependencies

- **blocked by**: 20261203-0320-react-18
- **blocks**: 20261203-1100-react-19

## Notes

Roadmap: plan 20261203-1100-react-antd-roadmap (step 2). Done together with
20261203-1030-tailwind.

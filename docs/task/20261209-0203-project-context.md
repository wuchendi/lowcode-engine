# 20261209-0203-project-context Keep and use the project utils and constants

- **status**: pending
- **priority**: P1
- **owner**: (unassigned)
- **createdAt**: 2026-12-09 02:03

## Description

Read in the code, not reproduced yet. The code generator reads `utils` and
`constants` of the project schema, but:

- `packages/plugins/project/src/plugins/init.ts` restores only the pages and
  the messages of a saved or imported project. The next save (a preview also
  saves) writes the project without its other fields: data loss.
- The canvases do not read them from the project: React has `constants: {}`
  and the utils of the assets, Vue reads both from the page schema.
- The previews (`apps/designer/src/preview/`) pass neither.

Done when a project file with utils and constants keeps them through import,
save and export, and they work on the canvas, in the preview and in generated
code on the three runtimes.

## ActiveForm

Keeping the project utils and constants

## Dependencies

- **blocked by**: (none)
- **blocks**: (none)

## Notes

Found while planning 20261209-0203-runtime-fixes.

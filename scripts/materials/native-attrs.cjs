// `generate.cjs` and the `materials` tests (packages/materials/audit.ts) read it.

/** Native attributes the docs list and the components forward to their inner element. */
const NATIVE_ATTRS = new Set([
  'placeholder',
  'maxlength',
  'minlength',
  'readonly',
  'disabled',
  'autofocus',
  'autocomplete',
  'name',
  'rows',
  'max',
  'min',
  'step',
  'multiple',
  'capture',
  'accept',
  'alt',
  'referrerpolicy',
  'referrerPolicy',
  'inputmode',
  'inputAlign',
  'tabindex',
  'form',
  'resize',
  'id',
  'href',
  'target',
])

module.exports = { NATIVE_ATTRS }

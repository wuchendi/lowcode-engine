/**
 * The Monaco of the code editors, loaded by the first editor
 * (`setMonacoLoader` in `editor.ts`): the editor features and the languages
 * the editors use. Language services: javascript / typescript, json and css
 * in the setters and the source panel, html (`.vue`) in the code generator
 * preview; tokenizers also for its markdown and yaml. Add a language when an
 * editor uses a new one.
 */
import 'monaco-editor/features/register.all'
import 'monaco-editor/languages/definitions/javascript/register'
import 'monaco-editor/languages/definitions/typescript/register'
import 'monaco-editor/languages/definitions/css/register'
import 'monaco-editor/languages/definitions/html/register'
import 'monaco-editor/languages/definitions/markdown/register'
import 'monaco-editor/languages/definitions/yaml/register'

export * from 'monaco-editor/editor'
export * as css from 'monaco-editor/languages/features/css/register'
export * as html from 'monaco-editor/languages/features/html/register'
export * as json from 'monaco-editor/languages/features/json/register'
export * as typescript from 'monaco-editor/languages/features/typescript/register'

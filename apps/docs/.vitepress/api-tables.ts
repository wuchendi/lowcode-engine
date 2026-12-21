import type { MarkdownOptions } from 'vitepress'
import type { Members } from './api-types.ts'

type Markdown = Parameters<NonNullable<MarkdownOptions['config']>>[0]

/** Names the type the tables below it are about, up to the next one */
export const MARKER = /^<!-- members: (.+) -->/

/** The first header of the tables that list members */
export const HEADER = '成员'

/**
 * Writes the members of the API tables as in the sources: a page has the name,
 * and the reader gets the parameters and the type. An unknown name is an error.
 */
export function apiTables(md: Markdown, types: Map<string, Members>) {
  const { escapeHtml } = md.utils
  md.core.ruler.push('api_tables', ({ tokens, env }) => {
    let members: Members | undefined
    let owner = ''
    for (const [i, token] of tokens.entries()) {
      const marker = token.type === 'html_block' && MARKER.exec(token.content)
      if (marker) {
        owner = marker[1]
        members = types.get(owner)
        if (!members) throw new Error(`${env.path}: no type "${owner}"`)
      }
      if (token.type !== 'table_open' || !members) continue
      // table > thead > tr > th > inline
      if (tokens[i + 4].content !== HEADER) continue
      for (let j = i; tokens[j].type !== 'table_close'; j++) {
        if (tokens[j].type !== 'tr_open' || tokens[j + 1].type !== 'td_open')
          continue
        const [code] = tokens[j + 2].children ?? []
        const member = members.get(code?.content)
        if (!member) {
          throw new Error(`${env.path}: no "${code?.content}" in ${owner}`)
        }
        code.type = 'html_inline'
        code.content =
          `<code>${escapeHtml(member.label)}</code>` +
          `<span class="api-type" v-pre>${escapeHtml(member.type)}</span>`
      }
    }
  })
}

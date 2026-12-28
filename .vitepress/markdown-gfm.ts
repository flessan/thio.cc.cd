import footnotePlugin from './markdown-it-footnote'

/** Add a GitHub-style checkbox to Markdown list items beginning with [ ] or [x]. */
function githubTaskLists(md: any): void {
  md.core.ruler.after('inline', 'github-task-lists', (state: any) => {
    const tokens = state.tokens

    for (let index = 2; index < tokens.length; index += 1) {
      const inline = tokens[index]
      const paragraph = tokens[index - 1]
      const listItem = tokens[index - 2]

      if (
        inline.type !== 'inline' ||
        paragraph.type !== 'paragraph_open' ||
        listItem.type !== 'list_item_open'
      ) {
        continue
      }

      const match = /^\[( |x|X)\]\s+/.exec(inline.content)
      const firstChild = inline.children?.[0]
      if (!match || !firstChild || firstChild.type !== 'text' || !firstChild.content.startsWith(match[0])) {
        continue
      }

      firstChild.content = firstChild.content.slice(match[0].length)
      inline.content = inline.content.slice(match[0].length)
      if (!firstChild.content) inline.children.shift()

      const checked = match[1].toLowerCase() === 'x'
      const checkbox = new state.Token('html_inline', '', 0)
      checkbox.content = '<input class="task-list-item-checkbox" type="checkbox" disabled' +
        (checked ? ' checked' : '') +
        ' aria-hidden="true">'

      inline.children.unshift(checkbox)
      listItem.attrJoin('class', 'task-list-item')

      // Mark the nearest owning list so its bullets can be removed in CSS.
      for (let parentIndex = index - 3; parentIndex >= 0; parentIndex -= 1) {
        const parent = tokens[parentIndex]
        if (
          (parent.type === 'bullet_list_open' || parent.type === 'ordered_list_open') &&
          parent.level === listItem.level - 1
        ) {
          parent.attrJoin('class', 'contains-task-list')
          break
        }
      }
    }
  })
}

/**
 * VitePress already enables GFM tables, strikethrough, autolinks, link
 * references, and GitHub alerts. Add the two pieces it does not ship with:
 * task-list checkboxes and Pandoc/GitHub-style footnote references.
 */
export function configureGithubMarkdown(md: any): void {
  md.use(githubTaskLists)
  md.use(footnotePlugin)
}

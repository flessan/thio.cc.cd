import { beforeAll, describe, expect, it } from 'vitest'
import { createMarkdownRenderer } from 'vitepress'
import { configureGithubMarkdown } from '../.vitepress/markdown-gfm'

let render: (source: string) => string

beforeAll(async () => {
  const markdown = await createMarkdownRenderer(process.cwd(), {
    config: configureGithubMarkdown
  })
  render = (source) => markdown.render(source)
})

describe('GitHub-flavored blog Markdown', () => {
  it('renders unchecked and completed task-list items', () => {
    const html = render([
      '- [ ] Draft the article',
      '- [x] Publish the article',
      ''
    ].join('\n'))

    expect(html).toContain('contains-task-list')
    expect(html).toContain('task-list-item')
    expect(html).toContain('type="checkbox" disabled')
    expect(html).toContain('type="checkbox" disabled checked')
    expect(html).toContain('Draft the article')
    expect(html).toContain('Publish the article')
  })

  it('renders footnote references and their return links', () => {
    const html = render([
      'A statement with a source.[^source]',
      '',
      '[^source]: The cited source appears in the footnote section.',
      ''
    ].join('\n'))

    expect(html).toContain('class="footnote-ref"')
    expect(html).toContain('id="fn1"')
    expect(html).toContain('class="footnotes"')
    expect(html).toContain('class="footnote-backref"')
    expect(html).toContain('The cited source appears in the footnote section.')
  })

  it('keeps the other common GitHub Markdown features working', () => {
    const html = render([
      '~~old wording~~ and https://example.com',
      '',
      '[VitePress][vitepress]',
      '',
      '| Feature | Status |',
      '| --- | --- |',
      '| Tables | Ready |',
      '',
      '[vitepress]: https://vitepress.dev/',
      '',
      '> [!NOTE]',
      '> This is a GitHub-style note.',
      ''
    ].join('\n'))

    expect(html).toContain('<s>old wording</s>')
    expect(html).toContain('href="https://example.com"')
    expect(html).toContain('href="https://vitepress.dev/"')
    expect(html).toContain('<table tabindex="0">')
    expect(html).toContain('class="note custom-block github-alert"')
    expect(html).toContain('This is a GitHub-style note.')
  })
})

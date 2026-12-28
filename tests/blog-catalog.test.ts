import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync
} from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { getBlogPosts, parseBlogFrontmatter } from '../.vitepress/blog-posts'

const root = process.cwd()
const blogDirectory = path.join(root, 'blog')

describe('blog catalogue', () => {
  it('automatically includes every Markdown article and sorts newest first', () => {
    const posts = getBlogPosts(blogDirectory)
    const files = readdirSync(blogDirectory)
      .filter(file => file.endsWith('.md') && file !== 'index.md')
      .map(file => file.replace(/\.md$/, ''))
      .sort()

    expect(posts.map(post => post.slug).sort()).toEqual(files)
    expect(new Set(posts.map(post => post.slug)).size).toBe(posts.length)

    for (let index = 1; index < posts.length; index += 1) {
      expect(posts[index - 1].date >= posts[index].date).toBe(true)
    }
  })

  it('uses article frontmatter as metadata and checks local covers', () => {
    const posts = getBlogPosts(blogDirectory)

    for (const post of posts) {
      const articlePath = path.join(blogDirectory, post.slug + '.md')
      expect(existsSync(articlePath), post.slug + ' article exists').toBe(true)

      const markdown = readFileSync(articlePath, 'utf8')
      const frontmatter = parseBlogFrontmatter(markdown)
      expect(post.title, post.slug + ' title').toBe(frontmatter.title)
      expect(post.date, post.slug + ' date').toBe(frontmatter.date)

      const cover = markdown.match(/<BlogCover\b[^>]*\bsrc=["']([^"']+)["']/i)?.[1]
      expect(post.image, post.slug + ' cover').toBe(frontmatter.image ?? cover ?? '/images/flessan-banner.webp')

      if (post.image.startsWith('/')) {
        expect(
          existsSync(path.join(root, 'public', post.image.slice(1))),
          post.slug + ' local cover exists'
        ).toBe(true)
      }
    }
  })

  it('discovers a new Markdown file without editing a catalogue', () => {
    const temporaryDirectory = mkdtempSync(path.join(os.tmpdir(), 'thio-blog-'))
    try {
      writeFileSync(path.join(temporaryDirectory, 'new-note.md'), [
        '---',
        'title: "A new note"',
        'date: "2026-12-28"',
        'description: "A note added directly to the blog folder."',
        'category: "Build notes"',
        'inLanguage: "en"',
        'topics:',
        '  - "Vite"',
        '  - "Markdown"',
        '---',
        '# A new note',
        ''
      ].join('\n'))
      const posts = getBlogPosts(temporaryDirectory)
      expect(posts).toHaveLength(1)
      expect(posts[0]).toMatchObject({
        slug: 'new-note',
        title: 'A new note',
        date: '2026-12-28',
        category: 'Build notes',
        topics: ['Vite', 'Markdown']
      })
    } finally {
      rmSync(temporaryDirectory, { recursive: true, force: true })
    }
  })
})

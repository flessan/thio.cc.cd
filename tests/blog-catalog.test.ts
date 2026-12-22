import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { blogPosts } from '../.vitepress/blog-posts'

const root = process.cwd()

function frontmatterValue(markdown: string, key: string): string {
  const frontmatter = markdown.match(/^---\s*\n([\s\S]*?)\n---/m)?.[1]
  if (!frontmatter) throw new Error('Missing YAML frontmatter')
  const line = frontmatter.split('\n').find((item) => item.startsWith(key + ':'))
  if (!line) throw new Error('Missing frontmatter field: ' + key)
  const value = line.slice(key.length + 1).trim()
  return value.startsWith('"') && value.endsWith('"') ? value.slice(1, -1) : value
}

describe('blog catalogue', () => {
  it('uses unique slugs and sorts newest articles first', () => {
    const slugs = blogPosts.map((post) => post.slug)
    expect(new Set(slugs).size).toBe(slugs.length)

    for (const post of blogPosts) {
      expect(post.date, post.slug + ' uses an ISO calendar date').toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }

    for (let index = 1; index < blogPosts.length; index += 1) {
      expect(blogPosts[index - 1].date >= blogPosts[index].date).toBe(true)
    }
  })

  it('keeps every catalogue entry aligned with its article metadata and cover', () => {
    for (const post of blogPosts) {
      const articlePath = path.join(root, 'blog', post.slug + '.md')
      expect(existsSync(articlePath), post.slug + ' article exists').toBe(true)

      const markdown = readFileSync(articlePath, 'utf8')
      expect(frontmatterValue(markdown, 'date'), post.slug + ' date').toBe(post.date)

      const image = frontmatterValue(markdown, 'image')
      expect(image, post.slug + ' catalogue image').toBe(post.image)

      const cover = markdown.match(/<BlogCover\b[^>]*\bsrc="([^"]+)"/)?.[1]
      expect(cover, post.slug + ' has a cover component').toBe(post.image)
      expect(post.image.toLowerCase()).not.toContain('license-summary')

      if (post.image.startsWith('/')) {
        expect(
          existsSync(path.join(root, 'public', post.image.slice(1))),
          post.slug + ' local image exists'
        ).toBe(true)
      }
    }
  })
})

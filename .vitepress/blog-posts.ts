import fs from 'node:fs'
import path from 'node:path'

export type BlogPost = {
  slug: string
  title: string
  date: string
  description: string
  category: string
  image: string
  imageAlt: string
  language: 'en' | 'id'
  topics: string[]
}

type Frontmatter = Record<string, unknown>

const legacyCategories: Record<string, string> = {
  "minimalist-terminal-task-ux": "Linux & desktop software",
  "qr-code-is-the-main-action": "Streaming & community tools",
  "streaming-overlay-live-state": "Streaming & community tools",
  "aku-menjalani-satu-kehidupan-lalu-terbangun": "Personal notes",
  "browser-authenticator": "Web security & tooling",
  "8css-shipping-a-fork": "Frontend & packaging",
  "goampp-linux-cross-platform": "Linux & desktop software",
  "compact-mode-is-not-the-layout": "UI & desktop UX",
  "erd-without-database": "Programming & education",
  "kontekstual-language": "Programming & education",
  "telegraph-cloud": "Backend & APIs",
  "admin-panel-everywhere": "Developer tools",
  "anto-ltg-toolkit": "Windows & repair",
  "hello-internet": "Personal notes",
  "slate-de": "Linux & systems",
  "teksreceh": "Internet culture",
  "gdips-reborn": "Community & games",
  "internet-of-thio": "Personal notes"
}
const legacyTopics: Record<string, string[]> = {
  "minimalist-terminal-task-ux": [
    "Linux",
    "TUI",
    "Todoist",
    "keyboard UX",
    "Hyprland"
  ],
  "qr-code-is-the-main-action": [
    "OBS",
    "streaming",
    "QR code",
    "overlay design",
    "accessibility"
  ],
  "streaming-overlay-live-state": [
    "OBS",
    "streaming",
    "Cloudflare Pages",
    "community",
    "moderation"
  ],
  "aku-menjalani-satu-kehidupan-lalu-terbangun": [
    "mimpi buruk",
    "pengalaman mimpi",
    "tidur",
    "emosi",
    "cerita pribadi"
  ],
  "browser-authenticator": [
    "authenticator",
    "OTP",
    "browser extension",
    "cross-platform",
    "security"
  ],
  "8css-shipping-a-fork": [
    "CSS",
    "8.css",
    "npm",
    "packaging",
    "windows 8",
    "open source"
  ],
  "goampp-linux-cross-platform": [
    "Linux",
    "GoAMPP",
    "cross-platform",
    "desktop",
    "release engineering"
  ],
  "compact-mode-is-not-the-layout": [
    "AdbPureFlow",
    "Fyne",
    "desktop UI",
    "responsive layout",
    "UX"
  ],
  "erd-without-database": [
    "ERD",
    "Android Studio",
    "education",
    "data modeling",
    "Indonesian"
  ],
  "kontekstual-language": [
    "programming",
    "language design",
    "education",
    "Indonesian",
    "learning"
  ],
  "telegraph-cloud": [
    "storage",
    "APIs",
    "Cloudflare",
    "developer tools"
  ],
  "admin-panel-everywhere": [
    "APIs",
    "developer tools",
    "Telegraph Cloud",
    "OpenAPI"
  ],
  "anto-ltg-toolkit": [
    "Windows",
    "drivers",
    "maintenance",
    "developer tools"
  ],
  "hello-internet": [
    "personal",
    "web",
    "learning",
    "story"
  ],
  "slate-de": [
    "Linux",
    "Rust",
    "Wayland",
    "desktop",
    "learning"
  ],
  "teksreceh": [
    "Indonesian internet",
    "text tools",
    "web toy",
    "React",
    "web"
  ],
  "gdips-reborn": [
    "Geometry Dash",
    "community",
    "open source",
    "story"
  ],
  "internet-of-thio": [
    "personal",
    "web",
    "learning",
    "story"
  ]
}

function scalar(value: string): unknown {
  const text = value.trim()
  if (!text) return ''
  if (text.startsWith('"')) {
    try { return JSON.parse(text) } catch { return text.slice(1, -1) }
  }
  if (text.startsWith("'") && text.endsWith("'")) return text.slice(1, -1).replace(/''/g, "'")
  if (text === 'true') return true
  if (text === 'false') return false
  if (text === 'null' || text === '~') return null
  return text.replace(/\s+#.*$/, '')
}

export function parseBlogFrontmatter(markdown: string): Frontmatter {
  const block = markdown.match(/^---\s*\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/)
  if (!block) return {}
  const values: Frontmatter = {}
  let listKey: string | undefined

  for (const line of block[1].split(/\r?\n/)) {
    const item = line.match(/^\s+-\s*(.*)$/)
    if (item && listKey) {
      const list = values[listKey]
      if (Array.isArray(list)) list.push(scalar(item[1]))
      continue
    }
    const entry = line.match(/^([A-Za-z][\w-]*):(?:\s*(.*))?$/)
    if (!entry) continue
    const [, key, rawValue = ''] = entry
    if (!rawValue.trim()) {
      values[key] = []
      listKey = key
    } else {
      values[key] = scalar(rawValue)
      listKey = undefined
    }
  }
  return values
}

function text(value: unknown, fallback = ''): string {
  return typeof value === 'string' ? value.trim() : value == null ? fallback : String(value).trim()
}

function dateOnly(value: unknown): string {
  if (value instanceof Date) return Number.isNaN(value.getTime()) ? '' : value.toISOString().slice(0, 10)
  const raw = text(value)
  const isoDate = raw.match(/^\d{4}-\d{2}-\d{2}/)?.[0]
  if (isoDate) return isoDate
  const parsed = new Date(raw)
  return raw && !Number.isNaN(parsed.getTime()) ? parsed.toISOString().slice(0, 10) : ''
}

function stringList(value: unknown): string[] {
  return Array.isArray(value) ? value.map(item => text(item)).filter(Boolean) : []
}

/** Build the catalogue from Markdown files; each filename becomes its URL slug. */
export function getBlogPosts(blogDirectory = path.resolve(process.cwd(), 'blog')): BlogPost[] {
  if (!fs.existsSync(blogDirectory)) return []
  return fs.readdirSync(blogDirectory, { withFileTypes: true })
    .filter(entry => entry.isFile() && entry.name.endsWith('.md') && entry.name !== 'index.md')
    .map(entry => {
      const filePath = path.join(blogDirectory, entry.name)
      const markdown = fs.readFileSync(filePath, 'utf8')
      const frontmatter = parseBlogFrontmatter(markdown)
      const slug = entry.name.replace(/\.md$/i, '')
      const title = text(frontmatter.title)
      const date = dateOnly(frontmatter.date)
      if (!title) throw new Error('blog/' + entry.name + ' is missing a title in frontmatter.')
      if (!date) throw new Error('blog/' + entry.name + ' needs date: "YYYY-MM-DD" in frontmatter.')

      const cover = markdown.match(/<BlogCover\b[^>]*\bsrc=["']([^"']+)["']/i)
      const coverAlt = markdown.match(/<BlogCover\b[^>]*\balt=["']([^"']+)["']/i)
      const image = text(frontmatter.image, cover?.[1] ?? '/images/flessan-banner.webp')
      const imageAlt = text(frontmatter.imageAlt, coverAlt?.[1] ?? title)
      const postTopics = stringList(frontmatter.topics)
      const keywords = stringList(frontmatter.keywords)
      const language = text(frontmatter.inLanguage ?? frontmatter.language, 'en').toLowerCase()

      return {
        slug,
        title,
        date,
        description: text(frontmatter.description),
        category: text(frontmatter.category, legacyCategories[slug] ?? 'Notes') || 'Notes',
        image,
        imageAlt,
        language: (language.startsWith('id') ? 'id' : 'en') as BlogPost['language'],
        topics: postTopics.length ? postTopics : legacyTopics[slug] ?? keywords
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

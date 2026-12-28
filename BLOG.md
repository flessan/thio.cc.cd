# Writing for the blog

Add a Markdown file directly to `blog/`. Its file name becomes the URL slug. The post is automatically included in the archive, latest-post sections, previous/next navigation, RSS feed, sitemap, and article metadata.

Create `blog/my-new-note.md` with this frontmatter:

```md
---
title: "A title people can understand"
date: "2026-12-28"
description: "A short summary for the archive and search previews."
image: "/images/covers/my-new-note.webp"
imageAlt: "A description of the cover image"
inLanguage: "en"
category: "Build notes"
topics:
  - "Vite"
  - "Open source"
---

<BlogCover src="/images/covers/my-new-note.webp" alt="A description of the cover image" />

# A title people can understand

Write normally in Markdown. Headings, links, code blocks, images, and lists work as usual.

<PostMeta date="2026-12-28" />
<PostTools />
<PostNav />
```

## Required fields

- `title`: article title.
- `date`: publication date in `YYYY-MM-DD` format.

## Optional fields

- `description`: archive and search summary.
- `image` and `imageAlt`: Open Graph and archive cover; a `BlogCover` image is used when `image` is omitted.
- `category`: archive filter group. Defaults to `Notes`.
- `topics`: related-reading and search terms. Falls back to `keywords`.
- `inLanguage`: `en` or `id`; defaults to `en`.

No catalogue file or navigation entry needs to be edited. During `pnpm dev`, adding, changing, or removing a Markdown file in `blog/` refreshes the archive automatically.

## Before publishing

Run `pnpm run check` to typecheck the site, run the tests, and build the production output.

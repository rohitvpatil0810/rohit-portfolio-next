# Blog posts

Each post is a single `.mdx` file in this folder. The filename (without
`.mdx`) becomes the URL slug, so `building-now-tuned.mdx` is served at
`/blog/building-now-tuned`.

Every file starts with frontmatter:

```yaml
---
title: "Post title"
description: "One-line summary for the index page and search results."
date: "2026-12-14"
tags: ["Go", "WebSockets"]
image: "/blog-images/my-post/cover.png"
---

The `image` field is optional. When set, it is used as the OpenGraph
and Twitter card image (1200x630 PNG works best). When omitted, the
site-wide `/og.png` is used.
```

Then write the post in Markdown/MDX below it. No registry to update:
`src/lib/blog.ts` discovers files automatically, sorts by date (newest
first), and feeds the `/blog` index, the sitemap, and static generation.

Conventions:

- Images go in `public/blog-images/<slug>/` and are referenced as
  `/blog-images/<slug>/image.png`.
- Code fences get syntax highlighting; GFM tables/task lists are supported.
- External links open in a new tab automatically.
- Never publish secrets (server URLs, tokens, API keys) in a post.
  Use placeholders like `your-server.example.com` and `<token>`.

import fs from "fs";
import path from "path";
import matter from "gray-matter";

/**
 * Blog posts live as `.mdx` files in `content/blog/`.
 *
 * Each file must start with YAML frontmatter:
 *
 * ---
 * title: "My post title"
 * description: "One-line summary shown on the index and in search results."
 * date: "2026-12-14"
 * tags: ["Go", "WebSockets"]
 * ---
 *
 * The filename without the `.mdx` extension becomes the URL slug
 * (`content/blog/my-post.mdx` -> `/blog/my-post`). Posts are discovered
 * automatically. Drop a file in and it appears on `/blog` and in the
 * sitemap, sorted newest first. No registry to edit.
 *
 * This module reads from the filesystem, so it may only be imported from
 * Server Components / route handlers, never from client code.
 */

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  /** ISO date string from frontmatter, e.g. "2026-12-14" */
  date: string;
  tags: string[];
  /** Optional OpenGraph image path from frontmatter, e.g. "/blog-images/my-post/cover.png" */
  image?: string;
  /** Rough reading time in minutes, derived from word count. */
  readingTimeMinutes: number;
}

export interface BlogPost extends BlogPostMeta {
  /** MDX body with frontmatter stripped, ready for `compileMDX`. */
  content: string;
}

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

function slugFromFilename(filename: string): string {
  return filename.replace(/\.mdx$/, "");
}

function estimateReadingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): BlogPostMeta {
  return {
    slug,
    title: typeof data.title === "string" ? data.title : slug,
    description: typeof data.description === "string" ? data.description : "",
    date:
      data.date instanceof Date
        ? data.date.toISOString().slice(0, 10)
        : typeof data.date === "string"
          ? data.date
          : "",
    tags: Array.isArray(data.tags)
      ? data.tags.filter((t): t is string => typeof t === "string")
      : [],
    image: typeof data.image === "string" ? data.image : undefined,
    readingTimeMinutes: estimateReadingTimeMinutes(content),
  };
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map(slugFromFilename);
}

export function getAllPosts(): BlogPostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf8");
      const { data, content } = matter(raw);
      return toMeta(slug, data, content);
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): BlogPost | null {
  const file = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;

  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return { ...toMeta(slug, data, content), content };
}

export function formatBlogDate(isoDate: string): string {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

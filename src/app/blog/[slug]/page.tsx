import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { IconArrowLeft, IconCalendar, IconClock } from "@tabler/icons-react";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";
import { formatBlogDate, getAllPostSlugs, getPostBySlug } from "@/lib/blog";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const image = post.image ?? "/og.png";

  return {
    title: `${post.title} | Rohit Patil`,
    description: post.description,
    keywords: post.tags,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      tags: post.tags,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [image],
    },
  };
}

/** Element overrides for MDX-rendered markdown. */
const mdxComponents = {
  a: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        {...props}
      >
        {children}
      </a>
    );
  },
  img: (props: React.ImgHTMLAttributes<HTMLImageElement>) => (
    // Posts reference images from /public, e.g. /blog-images/my-post/diagram.png
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...props}
      className="rounded-lg border border-gray-700"
      loading="lazy"
      alt={props.alt ?? ""}
    />
  ),
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { content } = await compileMDX({
    source: post.content,
    options: {
      mdxOptions: {
        remarkPlugins: [remarkGfm],
        rehypePlugins: [rehypeHighlight],
      },
    },
    components: mdxComponents,
  });

  return (
    <>
      <Navbar />
      <main className="pb-10 pt-28 sm:pt-32">
        <article className="mx-auto max-w-3xl px-2">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-sm text-gray-300 transition-colors hover:text-light-green"
          >
            <IconArrowLeft size={16} /> All posts
          </Link>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-gray-300">{post.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-gray-700 pb-6 text-sm text-gray-400">
            <span className="inline-flex items-center gap-1">
              <IconCalendar size={16} />
              {formatBlogDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1">
              <IconClock size={16} />
              {post.readingTimeMinutes} min read
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-gray-600 bg-light-green bg-opacity-10 px-2.5 py-1 text-xs text-light-green"
              >
                {tag}
              </span>
            ))}
          </div>

          <div
            className="
              prose prose-invert mt-8 max-w-none
              prose-headings:text-white
              prose-a:text-light-green prose-a:no-underline hover:prose-a:underline
              prose-code:text-light-green prose-code:before:content-none prose-code:after:content-none
              prose-pre:border prose-pre:border-gray-700 prose-pre:bg-[#0d1117]
              prose-img:rounded-lg
            "
          >
            {content}
          </div>

          <div className="mt-12 border-t border-gray-700 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-sm text-gray-300 transition-colors hover:text-light-green"
            >
              <IconArrowLeft size={16} /> Back to all posts
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

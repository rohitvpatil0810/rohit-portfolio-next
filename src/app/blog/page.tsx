import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight, IconCalendar, IconClock } from "@tabler/icons-react";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar";
import { formatBlogDate, getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Rohit Patil | Blog",
  description:
    "Notes on building software: real projects, debugging stories, and lessons from shipping cross-platform systems.",
  openGraph: {
    type: "website",
    title: "Rohit Patil | Blog",
    description:
      "Notes on building software: real projects, debugging stories, and lessons from shipping cross-platform systems.",
    url: "/blog",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Rohit Patil | Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohit Patil | Blog",
    description:
      "Notes on building software: real projects, debugging stories, and lessons from shipping cross-platform systems.",
    images: ["/og.png"],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <Navbar />
      <main className="pb-10 pt-28 sm:pt-32">
        <div className="mx-auto max-w-3xl px-2">
          <h1 className="text-4xl font-bold sm:text-5xl">
            Blog
          </h1>
          <p className="mt-4 text-gray-300">
            Stories from building things: the architecture decisions, the
            bugs, and what I learned along the way.
          </p>

          <div className="mt-10 flex flex-col gap-6">
            {posts.length === 0 && (
              <p className="text-gray-400">
                No posts yet. Check back soon.
              </p>
            )}

            {posts.map((post) => (
              <article
                key={post.slug}
                className="rounded-xl border border-gray-700 bg-light-green bg-opacity-5 p-5 transition-colors hover:border-light-green hover:border-opacity-40 sm:p-6"
              >
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-400">
                  <span className="inline-flex items-center gap-1">
                    <IconCalendar size={14} />
                    {formatBlogDate(post.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <IconClock size={14} />
                    {post.readingTimeMinutes} min read
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-semibold">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-white transition-colors hover:text-light-green"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-2 text-gray-300">{post.description}</p>

                {post.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-gray-600 bg-charcoal-black px-2.5 py-1 text-xs text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-light-green hover:underline"
                >
                  Read post <IconArrowRight size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

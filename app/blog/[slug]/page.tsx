import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { notFound } from "next/navigation";
import { BlogLayout } from "@/components/BlogLayout";
import { formatBlogDate, getPublishedBlogPost, getPublishedBlogPosts } from "@/lib/blog";

export const dynamicParams = false;

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const markdownComponents: Components = {
  img({ src, alt = "", title }) {
    if (typeof src !== "string" || !src.startsWith("/blog/") || src.includes("..") || src.includes("\\") || src.includes("%")) {
      return alt ? <span className="blog-image-alt">{alt}</span> : null;
    }

    return (
      <figure className="blog-inline-figure">
        <Image src={src} alt={alt} width={1200} height={800} sizes="(max-width: 760px) 100vw, 720px"/>
        {title && <figcaption>{title}</figcaption>}
      </figure>
    );
  },
};

export async function generateStaticParams() {
  const posts = await getPublishedBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogPost(slug);
  if (!post) notFound();

  return {
    title: `${post.metadata.title} | Zappd`,
    description: post.metadata.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metadata.title,
      description: post.metadata.description,
      type: "article",
      publishedTime: `${post.metadata.date}T00:00:00.000Z`,
      ...(post.metadata.image ? { images: [{ url: post.metadata.image, alt: post.metadata.imageAlt }] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPublishedBlogPost(slug);
  if (!post) notFound();

  return (
    <BlogLayout>
      <main className="blog-main blog-article-main">
        <Link className="blog-back-link" href="/blog">← All articles</Link>
        <article className="blog-article">
          <header className="blog-article-header">
            <p className="eyebrow"><span className="eyebrow-rule"/> FIELD NOTES / ZAPPD</p>
            <h1>{post.metadata.title}</h1>
            <p className="blog-article-description">{post.metadata.description}</p>
            <div className="blog-article-byline">
              <span>By {post.metadata.author}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.metadata.date}>{formatBlogDate(post.metadata.date)}</time>
            </div>
            {post.metadata.image && (
              <figure className="blog-feature-image">
                <Image src={post.metadata.image} alt={post.metadata.imageAlt ?? ""} width={1440} height={810} priority sizes="(max-width: 760px) 100vw, 900px"/>
              </figure>
            )}
          </header>
          <div className="blog-prose">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>{post.content}</ReactMarkdown>
          </div>
        </article>
        <div className="blog-article-end"><Link href="/blog">← More from Zappd</Link></div>
      </main>
    </BlogLayout>
  );
}

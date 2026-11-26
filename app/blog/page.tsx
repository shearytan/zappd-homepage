import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogLayout } from "@/components/BlogLayout";
import { formatBlogDate, getPublishedBlogPosts, paginateBlogPosts, parseBlogPage } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Zappd",
  description: "Ideas, guides, and stories about building robots with Zappd.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "Blog | Zappd",
    description: "Ideas, guides, and stories about building robots with Zappd.",
    type: "website",
  },
};

type BlogIndexProps = {
  searchParams: Promise<{ page?: string | string[] }>;
};

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const query = await searchParams;
  const page = parseBlogPage(query.page);
  if (page === null) notFound();

  const posts = await getPublishedBlogPosts();
  const result = paginateBlogPosts(posts, page);
  if (!result) notFound();

  return (
    <BlogLayout>
      <main className="blog-main">
        <section className="blog-intro" aria-labelledby="blog-heading">
          <p className="eyebrow"><span className="eyebrow-rule"/> FIELD NOTES / ZAPPD</p>
          <h1 id="blog-heading">Ideas for what&apos;s next.</h1>
          <p>Ideas, guides, and stories about building robots.</p>
        </section>

        {result.posts.length === 0 ? (
          <section className="blog-empty" aria-labelledby="blog-empty-heading">
            <span className="micro-label">ZAPPD / FIELD NOTES</span>
            <h2 id="blog-empty-heading">Our first articles are on the way.</h2>
            <p>Ideas, guides, and stories about building robots. Our first articles are on the way.</p>
            <Link className="button button-primary" href="/#top">Explore Zappd <span aria-hidden="true">↗</span></Link>
          </section>
        ) : (
          <>
            <div className="blog-list" aria-label="Articles">
              {result.posts.map((post) => (
                <article className="blog-card" key={post.slug}>
                  <p className="blog-card-date"><time dateTime={post.metadata.date}>{formatBlogDate(post.metadata.date)}</time></p>
                  <h2><Link href={`/blog/${post.slug}`}>{post.metadata.title}</Link></h2>
                  <p>{post.metadata.description}</p>
                  <Link className="blog-card-link" href={`/blog/${post.slug}`}>Read article <span aria-hidden="true">↗</span></Link>
                </article>
              ))}
            </div>

            {result.pageCount > 1 && (
              <nav className="blog-pagination" aria-label="Article pages">
                {result.page > 1 ? <Link href={result.page === 2 ? "/blog" : `/blog?page=${result.page - 1}`}>← Newer articles</Link> : <span/>}
                <span>Page {result.page} of {result.pageCount}</span>
                {result.page < result.pageCount ? <Link href={`/blog?page=${result.page + 1}`}>Older articles →</Link> : <span/>}
              </nav>
            )}
          </>
        )}
      </main>
    </BlogLayout>
  );
}

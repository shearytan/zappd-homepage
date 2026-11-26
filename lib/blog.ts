import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export const BLOG_PAGE_SIZE = 12;

const blogDirectory = path.join(process.cwd(), "content", "blog");
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isLocalBlogImage(value: string): boolean {
  const segments = value.split("/");
  return value.startsWith("/blog/")
    && !value.includes("//")
    && !/[?#%\\]/.test(value)
    && /^[a-zA-Z0-9/_\-.]+$/.test(value)
    && !segments.includes(".")
    && !segments.includes("..");
}

const dateSchema = z.preprocess(
  (value) => value instanceof Date && !Number.isNaN(value.getTime())
    ? value.toISOString().slice(0, 10)
    : value,
  z.iso.date(),
);

const metadataSchema = z.object({
  title: z.string().trim().min(1),
  date: dateSchema,
  description: z.string().trim().min(1),
  author: z.string().trim().min(1).default("Zappd"),
  image: z.string().refine(isLocalBlogImage, "Use a local image path under /blog/.").optional(),
  imageAlt: z.string().trim().min(1).optional(),
  draft: z.boolean().default(false),
}).strict().superRefine((metadata, context) => {
  if (metadata.image && !metadata.imageAlt) {
    context.addIssue({
      code: "custom",
      path: ["imageAlt"],
      message: "Add imageAlt text whenever image is set.",
    });
  }
});

export type BlogPostMetadata = z.infer<typeof metadataSchema>;

export type BlogPost = {
  slug: string;
  metadata: BlogPostMetadata;
  content: string;
};

export type BlogPostSummary = Pick<BlogPostMetadata, "title" | "date" | "description"> & {
  slug: string;
};

function contentError(fileName: string, details: string): Error {
  return new Error(`Could not read blog post content/blog/${fileName}: ${details}`);
}

export function parseBlogPost(markdown: string, fileName: string): BlogPost {
  const slug = fileName.endsWith(".md") ? fileName.slice(0, -3) : "";
  if (!slugPattern.test(slug)) {
    throw contentError(fileName, "name the file with a lowercase kebab-case slug, such as my-first-post.md.");
  }

  let parsed: matter.GrayMatterFile<string>;
  try {
    parsed = matter(markdown);
  } catch (error) {
    const details = error instanceof Error ? error.message : "frontmatter could not be parsed.";
    throw contentError(fileName, details);
  }

  const rawMetadata: unknown = parsed.data;
  const result = metadataSchema.safeParse(rawMetadata);
  if (!result.success) {
    const details = result.error.issues
      .map((issue) => `${issue.path.join(".") || "frontmatter"}: ${issue.message}`)
      .join("; ");
    throw contentError(fileName, details);
  }

  return { slug, metadata: result.data, content: parsed.content.trim() };
}

function isPublishedOn(post: BlogPost, now: Date): boolean {
  return !post.metadata.draft && post.metadata.date <= now.toISOString().slice(0, 10);
}

function compareNewestFirst(a: BlogPost, b: BlogPost): number {
  if (a.metadata.date !== b.metadata.date) {
    return a.metadata.date < b.metadata.date ? 1 : -1;
  }
  return a.slug < b.slug ? -1 : a.slug > b.slug ? 1 : 0;
}

export function listPublishedBlogPosts(posts: BlogPost[], now = new Date()): BlogPost[] {
  return posts.filter((post) => isPublishedOn(post, now)).sort(compareNewestFirst);
}

export async function getPublishedBlogPosts(now = new Date()): Promise<BlogPost[]> {
  let fileNames: string[];
  try {
    fileNames = await readdir(blogDirectory);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return [];
    throw error;
  }

  const posts = await Promise.all(fileNames
    .filter((fileName) => fileName.endsWith(".md"))
    .sort()
    .map(async (fileName) => parseBlogPost(await readFile(path.join(blogDirectory, fileName), "utf8"), fileName)));

  return listPublishedBlogPosts(posts, now);
}

export async function getPublishedBlogPost(slug: string, now = new Date()): Promise<BlogPost | null> {
  if (!slugPattern.test(slug)) return null;

  let markdown: string;
  try {
    markdown = await readFile(path.join(blogDirectory, `${slug}.md`), "utf8");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return null;
    throw error;
  }

  const post = parseBlogPost(markdown, `${slug}.md`);
  return isPublishedOn(post, now) ? post : null;
}

export function parseBlogPage(value: string | string[] | undefined): number | null {
  if (value === undefined) return 1;
  if (Array.isArray(value) || !/^[1-9]\d*$/.test(value)) return null;

  const page = Number(value);
  return Number.isSafeInteger(page) ? page : null;
}

export function paginateBlogPosts(posts: BlogPost[], page: number) {
  const pageCount = Math.max(1, Math.ceil(posts.length / BLOG_PAGE_SIZE));
  if (!Number.isSafeInteger(page) || page < 1 || page > pageCount) return null;

  const start = (page - 1) * BLOG_PAGE_SIZE;
  return {
    posts: posts.slice(start, start + BLOG_PAGE_SIZE),
    page,
    pageCount,
    total: posts.length,
  };
}

export function toBlogPostSummary(post: BlogPost): BlogPostSummary {
  return {
    slug: post.slug,
    title: post.metadata.title,
    date: post.metadata.date,
    description: post.metadata.description,
  };
}

export function formatBlogDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00.000Z`));
}

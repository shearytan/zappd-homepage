import { describe, expect, it } from "vitest";
import {
  formatBlogDate,
  getPublishedBlogPost,
  listPublishedBlogPosts,
  paginateBlogPosts,
  parseBlogPage,
  parseBlogPost,
} from "@/lib/blog";

function post(slug: string, date: string, extra = "") {
  return parseBlogPost(`---\ntitle: ${slug}\ndate: "${date}"\ndescription: Description for ${slug}\n${extra}---\n\nA short article.`, `${slug}.md`);
}

describe("Markdown blog content", () => {
  it("parses a post and supplies the default author and draft state", () => {
    const result = parseBlogPost("---\ntitle: First robot\ndate: 2026-04-03\ndescription: A practical guide.\n---\n\n## Start here", "first-robot.md");

    expect(result).toMatchObject({
      slug: "first-robot",
      metadata: { title: "First robot", date: "2026-04-03", author: "Zappd", draft: false },
      content: "## Start here",
    });
  });

  it("reports the source filename and missing fields for invalid frontmatter", () => {
    expect(() => parseBlogPost("---\ntitle: Incomplete\n---\nBody", "incomplete-post.md"))
      .toThrow(/content\/blog\/incomplete-post\.md: .*date: Invalid input.*description: Invalid input/);
  });

  it("requires accessible alt text and local paths for frontmatter images", () => {
    const missingAlt = "---\ntitle: Image post\ndate: \"2026-04-03\"\ndescription: Summary\nimage: /blog/arm.png\n---\nBody";
    const remoteImage = "---\ntitle: Image post\ndate: \"2026-04-03\"\ndescription: Summary\nimage: https://example.com/arm.png\nimageAlt: Robot arm\n---\nBody";

    expect(() => parseBlogPost(missingAlt, "image-post.md")).toThrow(/imageAlt/);
    expect(() => parseBlogPost(remoteImage, "image-post.md")).toThrow(/local image path under \/blog\//);
  });

  it("lists only published posts in descending date order with a stable slug tie-break", () => {
    const posts = [
      post("zeta", "2026-04-03"),
      post("draft-post", "2026-04-05", "draft: true\n"),
      post("alpha", "2026-04-03"),
      post("future-post", "2026-04-06"),
      post("newest", "2026-04-04"),
    ];

    expect(listPublishedBlogPosts(posts, new Date("2026-04-05T23:59:00.000Z")).map(({ slug }) => slug))
      .toEqual(["newest", "alpha", "zeta"]);
  });

  it("accepts valid pagination, returns twelve posts per page, and rejects invalid or missing posts", async () => {
    const posts = Array.from({ length: 13 }, (_, index) => post(`robot-${index + 1}`, "2026-04-03"));

    expect(parseBlogPage(undefined)).toBe(1);
    expect(parseBlogPage("2")).toBe(2);
    expect(parseBlogPage(["2", "3"])).toBeNull();
    expect(parseBlogPage("0")).toBeNull();
    expect(parseBlogPage("1.5")).toBeNull();
    expect(paginateBlogPosts(posts, 1)).toMatchObject({ page: 1, pageCount: 2, posts: posts.slice(0, 12) });
    expect(paginateBlogPosts(posts, 2)).toMatchObject({ page: 2, posts: [posts[12]] });
    expect(paginateBlogPosts(posts, 3)).toBeNull();
    expect(paginateBlogPosts([], 1)).toMatchObject({ page: 1, pageCount: 1, posts: [] });
    await expect(getPublishedBlogPost("blog-test-missing-post")).resolves.toBeNull();
    await expect(getPublishedBlogPost("../README")).resolves.toBeNull();
  });

  it("formats a date at midnight UTC", () => {
    expect(formatBlogDate("2026-04-03")).toBe("April 3, 2026");
  });
});

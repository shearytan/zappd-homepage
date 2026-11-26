import { WaitlistExperience } from "@/components/WaitlistExperience";
import { getPublishedBlogPosts, toBlogPostSummary } from "@/lib/blog";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const backendConfigured = Boolean(process.env.DATABASE_URL && process.env.WAITLIST_RATE_LIMIT_SECRET);
  const blogPosts = (await getPublishedBlogPosts()).slice(0, 3).map(toBlogPostSummary);
  return <WaitlistExperience backendConfigured={backendConfigured} blogPosts={blogPosts}/>;
}

import Link from "next/link";

export const metadata = { title: "Privacy | Zappd", description: "How Zappd handles waitlist information." };

export default function PrivacyPage() {
  return (
    <main className="privacy-page">
      <header className="site-nav privacy-nav"><Link className="wordmark" href="/">zappd<span>.</span></Link><Link className="privacy-back" href="/">Back to studio <span>↗</span></Link></header>
      <article className="privacy-content">
        <p className="eyebrow"><span className="eyebrow-rule"/> PRIVACY / ZAPPD</p>
        <h1>Your ideas stay yours.</h1>
        <p className="privacy-lede">This pre-launch preview collects only the information you choose to submit when joining the waitlist.</p>
        <section><h2>What we collect</h2><p>If you join, we store your email address and, if you choose to include one, the robot idea you entered. We normalize email addresses to prevent duplicate registrations. For abuse prevention, the signup service also processes your request address into a keyed hash used for rate limiting; expired rate-limit entries are removed as later requests arrive. We do not publish emails or ideas.</p></section>
        <section><h2>Why we collect it</h2><p>We use your email to contact you about Zappd access and product updates. Ideas help us understand what people hope to build. This website does not send your idea to an AI generation service.</p></section>
        <section><h2>Security and retention</h2><p>Waitlist records are stored in a private database with server-only access. We keep them while preparing and operating the Zappd launch, and will honor requests to remove your information. Rate limiting and abuse prevention protect the signup service.</p></section>
        <section><h2>Analytics</h2><p>Basic product events may be sent to Plausible Analytics only when the site owner configures it. Events contain no email, idea text, robot name, or other form content. The site does not add analytics by default.</p></section>
        <section><h2>Your choices</h2><p>Joining is optional. {process.env.NEXT_PUBLIC_CONTACT_EMAIL ? <>To ask about or remove a waitlist entry, email <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</a>.</> : <>Contact details will be published here before the public waitlist opens.</>}</p></section>
        <p className="privacy-updated">LAST UPDATED · NOVEMBER 2026</p>
      </article>
    </main>
  );
}

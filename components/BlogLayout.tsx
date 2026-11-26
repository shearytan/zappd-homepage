import Link from "next/link";
import { MoveUpRight } from "lucide-react";

export function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site-shell blog-shell">
      <header className="site-nav blog-nav">
        <Link className="wordmark" href="/" aria-label="Zappd home">zappd<span>.</span></Link>
        <nav className="blog-nav-links" aria-label="Main navigation">
          <Link href="/blog" aria-current="page">Blog</Link>
          <Link className="button button-nav" href="/#top">Join waitlist <MoveUpRight size={14}/></Link>
        </nav>
      </header>
      {children}
      <footer className="site-footer blog-footer">
        <Link className="footer-wordmark" href="/">zappd<span>.</span></Link>
        <span className="footer-copyright">© {new Date().getFullYear()} Zappd Robotics</span>
        <div className="footer-links">
          <Link href="/blog">Blog</Link>
          <Link href="/privacy">Privacy</Link>
          {process.env.NEXT_PUBLIC_CONTACT_EMAIL && <a href={`mailto:${process.env.NEXT_PUBLIC_CONTACT_EMAIL}`}>Contact <MoveUpRight size={12}/></a>}
        </div>
      </footer>
    </div>
  );
}

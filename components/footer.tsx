import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubMark } from "@/components/github-mark";
import { Brand } from "@/components/brand";
import { footerNavigation } from "@/data/project";
import { getGithubRepo } from "@/lib/server-config";

export function Footer() {
  const githubRepo = getGithubRepo();
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand-block"><Brand /><p>An independent x86-64 operating-system project.<br />Built from the ground up, one subsystem at a time.</p></div>
          <div className="footer-links"><div><span className="footer-label">Explore</span><Link href="/about">About</Link><Link href="/features">Features</Link><Link href="/architecture">Architecture</Link><Link href="/docs">Documentation</Link><Link href="/development#source-repository">GitHub / Source</Link></div><div><span className="footer-label">Project</span>{footerNavigation.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}{githubRepo && <a href={`https://github.com/${githubRepo}`} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12} /></a>}</div></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} HUA OS Project</span><span>Built from the ground up. Engineered with purpose.</span><span className="footer-mark"><GithubMark size={14} /> Independent systems engineering</span></div>
      </div>
    </footer>
  );
}

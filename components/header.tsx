"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Menu, Search, X, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import { ThemeSwitch } from "@/components/theme-switch";
import { SearchDialog } from "@/components/search-dialog";
import { primaryNavigation } from "@/data/project";
import { cx } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const openSearch = useCallback(() => setSearchOpen(true), []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openSearch]);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner shell">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {primaryNavigation.map((item) => <Link key={item.href} href={item.href} className={cx("nav-link", pathname === item.href || (item.href !== "/" && pathname.startsWith(`${item.href}/`)) ? "nav-link-active" : "")}>{item.label}</Link>)}<Link href="/development#source-repository" className={cx("nav-link", pathname === "/development" && "nav-link-active")}>GitHub</Link>
          </nav>
          <div className="header-actions">
            <button className="search-trigger" onClick={openSearch} aria-label="Search website"><Search size={16} /><span>Search</span><kbd>⌘ K</kbd></button>
            <ThemeSwitch />
            <Link href="/downloads" className="button button-small button-primary header-download">Download <ArrowUpRight size={14} /></Link>
            <button className="icon-button mobile-menu-trigger" onClick={() => setMobileOpen((open) => !open)} aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen}>{mobileOpen ? <X size={19} /> : <Menu size={19} />}</button>
          </div>
        </div>
        {mobileOpen && <nav className="mobile-nav shell" aria-label="Mobile navigation">{primaryNavigation.map((item) => <Link key={item.href} href={item.href} className={cx("mobile-nav-link", pathname.startsWith(item.href) && "mobile-nav-link-active")}>{item.label}</Link>)}<Link href="/downloads" className="mobile-nav-link mobile-nav-cta">Download HUA OS</Link><Link href="/development#source-repository" className="mobile-nav-link">GitHub / Source</Link></nav>}
      </header>
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

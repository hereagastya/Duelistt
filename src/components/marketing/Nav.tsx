"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { Wordmark } from "./Logo";

const LINKS = [
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#about", label: "About" },
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // A menu that survives a rotation into the desktop layout is a menu that
  // traps the page behind an invisible panel.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const close = () => setOpen(false);
    mq.addEventListener("change", close);
    return () => mq.removeEventListener("change", close);
  }, []);

  return (
    <header data-scrolled={scrolled || open}>
      <div>
        <Wordmark size={34}/>
        <nav id="nav-menu" data-open={open}>
          {LINKS.map(({href, label}) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <div>
          <Link href="/login">Sign in</Link>
          <Link href="/signup">Start free trial</Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <svg width="22" height="22" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d={open ? "m5 5 10 10M15 5 5 15" : "M2 7h16M2 13h16"}/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}

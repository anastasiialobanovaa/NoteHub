// components/Header/Header.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./Header.module.css";
import { GuestLinks, UserMenu } from "@/components/AuthNavigation/AuthNavigation";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // close the mobile menu after navigating to another page
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsMenuOpen(false);
  }

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMenuOpen]);

  return (
    <header className={css.header}>
      <div className={css.inner}>
        <Link href="/" aria-label="Home" className={css.logo}>
          <span className={css.logoIcon} aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
          </span>
          NoteHub
        </Link>

        <div className={css.right}>
          <nav
            aria-label="Main Navigation"
            id="main-navigation"
            className={`${css.nav} ${isMenuOpen ? css.navOpen : ""}`}
          >
            <ul className={css.navigation}>
              <li>
                <Link href="/" className={css.navLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/notes/filter/all" className={css.navLink}>
                  Notes
                </Link>
              </li>
              <GuestLinks />
            </ul>
          </nav>

          <UserMenu />

          <button
            type="button"
            className={css.burger}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {isMenuOpen ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

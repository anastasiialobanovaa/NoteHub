"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./SidebarNotes.module.css";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const icons: Record<string, React.ReactNode> = {
  all: (
    <svg {...iconProps}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 13 9 5 9-5" />
    </svg>
  ),
  Todo: (
    <svg {...iconProps}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="m8 12 3 3 5-6" />
    </svg>
  ),
  Work: (
    <svg {...iconProps}>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
      <path d="M14 3v6h6" />
    </svg>
  ),
  Personal: (
    <svg {...iconProps}>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </svg>
  ),
  Meeting: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <circle cx="15" cy="16" r="2.5" />
    </svg>
  ),
  Shopping: (
    <svg {...iconProps}>
      <path d="M5 7h14l-1 13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Z" />
      <path d="M9 10a3 3 0 0 0 6 0" />
      <path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
    </svg>
  ),
};

const items = [
  { slug: "all", label: "All notes" },
  { slug: "Todo", label: "Todo" },
  { slug: "Work", label: "Work" },
  { slug: "Personal", label: "Personal" },
  { slug: "Meeting", label: "Meeting" },
  { slug: "Shopping", label: "Shopping" },
];

const SidebarNotes = () => {
  const pathname = usePathname();

  return (
    <ul className={css.menuList}>
      {items.map(({ slug, label }) => {
        const href = `/notes/filter/${slug}`;
        const isActive = pathname === href;

        return (
          <li key={slug} className={css.menuItem}>
            <Link
              href={href}
              className={`${css.menuLink} ${isActive ? css.active : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              {icons[slug]}
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export default SidebarNotes;

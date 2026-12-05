"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type ReactNode } from "react";

export default function HeaderNav({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <div onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    }}>
      <button ref={button} type="button" className="menu-toggle"
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open} aria-controls="header-navigation"
        onClick={() => setOpen(open => !open)}>
        <span aria-hidden="true">{open ? "×" : "☰"}</span>
      </button>
      <nav id="header-navigation" className={open ? "is-open" : undefined}
        onClick={event => { if ((event.target as HTMLElement).closest("a")) setOpen(false); }}>
        <ul>
          {[
            { href: "/articles", label: "Articles" },
            { href: "/film-reviews", label: "Reviews" },
            { href: "/#film-nights", label: "Film Nights", activePath: "/film-nights" },
          ].map(({ href, label, activePath = href }) => {
            const active = pathname === activePath || pathname.startsWith(`${activePath}/`);
            const Component = href.includes("#") ? "a" : Link;
            return (
              <li key={href}>
                <Component href={href} aria-current={active ? (pathname === href ? "page" : "location") : undefined}>
                  {label}
                </Component>
              </li>
            );
          })}
          <li>{children}</li>
        </ul>
      </nav>
    </div>
  );
}

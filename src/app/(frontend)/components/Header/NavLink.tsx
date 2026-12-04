"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function NavLink({ href, activePath = href, children }: {
  href: string;
  activePath?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === activePath || pathname.startsWith(`${activePath}/`);
  const Component = href.includes("#") ? "a" : Link;

  return (
    <Component href={href} aria-current={active ? (pathname === href ? "page" : "location") : undefined}>
      {children}
    </Component>
  );
}

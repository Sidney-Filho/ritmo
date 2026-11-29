"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function NavLink({
  href,
  label,
  icon,
  matchPrefix = false,
}: {
  href: string;
  label: string;
  icon: ReactNode;
  /** Also highlight on child routes, e.g. /account/anything. */
  matchPrefix?: boolean;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (matchPrefix && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`relative flex h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 ${
        isActive
          ? "bg-accent-soft font-semibold text-accent-soft-ink before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-r-full before:bg-accent"
          : "font-medium text-muted hover:bg-surface-2 hover:text-ink"
      }`}
    >
      {icon}
      <span className="min-w-0 truncate">{label}</span>
    </Link>
  );
}

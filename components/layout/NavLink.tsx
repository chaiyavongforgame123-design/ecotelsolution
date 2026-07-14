"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMode } from "@/components/providers/ModeProvider";
import { navHref, isHashLink } from "@/lib/nav";
import type { NavKey } from "@/lib/content";

type Props = {
  navKey: NavKey;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  active?: boolean;
  onClick?: () => void;
};

/** Nav/CTA link that resolves its href from the current layout mode + route. */
export function NavLink({ navKey, children, className, style, active, onClick }: Props) {
  const pathname = usePathname();
  const { mode } = useMode();
  const href = navHref(navKey, mode, pathname);
  const shared = { className, style, onClick, "data-active": active ? "true" : undefined };

  if (isHashLink(href)) {
    return (
      <a href={href} {...shared}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...shared}>
      {children}
    </Link>
  );
}

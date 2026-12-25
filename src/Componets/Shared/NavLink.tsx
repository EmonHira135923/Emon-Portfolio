"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavLinkProps } from "../../types/portfolio";

const NavLink = ({ href, children, onClick }: NavLinkProps) => {
  const pathname = usePathname();
  const isActive = href.includes("#")
    ? false
    : href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative whitespace-nowrap px-1.5 py-2 2xl:px-2.5
        text-[10px] 2xl:text-xs
        font-semibold tracking-normal rounded-lg transition-all duration-200
        ${
          isActive
            ? "text-white bg-gradient-to-br from-cyan-500/10 to-purple-500/5 border border-cyan-400/20"
            : "text-white/40 hover:text-white/80 hover:bg-white/[0.04]"
        }`}
    >
      {isActive && (
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-3 h-px bg-cyan-400/70 rounded-full" />
      )}
      {children}
    </Link>
  );
};

export default NavLink;

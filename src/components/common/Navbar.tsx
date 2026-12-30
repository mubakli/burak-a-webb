"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Work", href: "/projects" },
  { name: "Experience", href: "/experience" },
  { name: "About", href: "/about" },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const isOpen = openPath === pathname;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const isActive = (href: string) =>
    pathname === href || (href === "/projects" && pathname.startsWith("/work/"));

  return (
    <header className="site-header">
      <nav className="shell nav-shell" aria-label="Primary navigation">
        <Link href="/" className="brand" aria-label="Burak Asarcikli, home">
          <span className="brand-avatar" aria-hidden="true">
            <Image
              src="/Myphoto.webp"
              alt=""
              fill
              sizes="170px"
              priority
            />
          </span>
          <span>Burak Asarcikli</span>
        </Link>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="nav-contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            Contact
          </Link>
        </div>

        <button
          type="button"
          className="menu-button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>

      <div id="mobile-navigation" className="mobile-nav" data-open={isOpen}>
        <div className="shell mobile-nav-inner">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              onClick={() => setOpenPath(null)}
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/contact"
            className="mobile-nav-cta"
            aria-current={pathname === "/contact" ? "page" : undefined}
            onClick={() => setOpenPath(null)}
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}

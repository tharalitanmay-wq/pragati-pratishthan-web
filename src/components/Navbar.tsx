"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpenForPath, setMobileOpenForPath] = useState<string | null>(
    null
  );
  const [openDropdown, setOpenDropdown] = useState<{
    label: string;
    path: string;
  } | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const mobileOpen = mobileOpenForPath === pathname;
  const activeDropdownLabel =
    openDropdown?.path === pathname ? openDropdown.label : null;

  const closeMenus = () => {
    setMobileOpenForPath(null);
    setOpenDropdown(null);
  };

  const isRouteActive = (href: string, children?: { href: string }[]) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return children?.some((c) => pathname.startsWith(c.href)) ?? false;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-canvas/95 backdrop-blur-sm border-b border-line">
      {/* Top Contact Bar */}
      <div className="bg-espresso-dark text-warm text-xs border-b border-espresso-deep/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 truncate">
            <a
              href={`mailto:${SITE_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors truncate"
            >
              <Mail className="w-3.5 h-3.5 shrink-0 text-peach" aria-hidden="true" />
              <span className="truncate">{SITE_INFO.email}</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
            >
              <Phone className="w-3.5 h-3.5 shrink-0 text-peach" aria-hidden="true" />
              <span>{SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline text-warm/80">
              Jawhar &amp; Mokhada, Palghar District
            </span>
            <div className="flex items-center gap-3 text-warm/85">
              {SITE_INFO.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Pragati Pratishthan on ${s.name}`}
                  className="hover:text-peach transition-colors text-[11px] font-medium"
                >
                  {s.name === "X (Twitter)" ? "X" : s.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[74px] sm:h-[78px] flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-espresso rounded-sm"
          >
            <div className="w-11 h-12 sm:w-12 sm:h-13 relative bg-white border border-line p-1 shrink-0 flex items-center justify-center rounded-sm">
              <Image
                src="/images/brand/logo.png"
                alt="Pragati Pratishthan Emblem"
                width={44}
                height={52}
                className="object-contain w-full h-full"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-serif-display font-bold text-base sm:text-lg text-ink group-hover:text-espresso transition-colors">
                {SITE_INFO.name}
              </span>
              <span className="block text-[11px] sm:text-xs font-medium text-muted tracking-wide">
                {SITE_INFO.tagline}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(item.href, item.children);
              if (item.children) {
                const isOpen = activeDropdownLabel === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() =>
                      setOpenDropdown({ label: item.label, path: pathname })
                    }
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenDropdown(
                          isOpen ? null : { label: item.label, path: pathname }
                        )
                      }
                      className={`inline-flex items-center gap-1 px-3.5 py-2 text-sm font-semibold transition-colors border-b-2 ${
                        active
                          ? "text-espresso border-espresso"
                          : "text-ink border-transparent hover:text-espresso"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-1.5 w-72 z-50">
                        <div className="bg-white rounded-md border border-line shadow-lg py-1.5">
                          {item.children.map((sub) => {
                            const subActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.href}
                                href={sub.href}
                                onClick={closeMenus}
                                className={`block px-4 py-2.5 transition-colors border-l-2 ${
                                  subActive
                                    ? "bg-warm text-espresso border-espresso"
                                    : "border-transparent hover:bg-warm/60 text-ink"
                                }`}
                              >
                                <span className="block text-sm font-semibold">
                                  {sub.label}
                                </span>
                                {sub.description && (
                                  <span className="block text-xs text-muted mt-0.5 leading-snug">
                                    {sub.description}
                                  </span>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm font-semibold transition-colors border-b-2 ${
                    active
                      ? "text-espresso border-espresso"
                      : "text-ink border-transparent hover:text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Donate CTA & Mobile Toggle */}
          <div className="flex items-center gap-2.5">
            <Link
              href="/donate"
              className="inline-flex items-center justify-center bg-espresso hover:bg-espresso-dark text-white font-semibold text-sm px-5 py-2.5 rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-espresso"
            >
              Donate
            </Link>

            <button
              type="button"
              onClick={() =>
                setMobileOpenForPath(mobileOpen ? null : pathname)
              }
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-line bg-white text-ink hover:bg-warm transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-white shadow-lg max-h-[calc(100vh-7rem)] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 divide-y divide-line"
          >
            {NAV_ITEMS.map((item) => {
              if (item.children) {
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(expanded ? null : item.label)
                      }
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between px-2 py-3 text-left text-sm font-semibold text-ink"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="pl-4 pb-2 space-y-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={closeMenus}
                            className={`block px-3 py-2 rounded-sm text-sm font-medium ${
                              pathname === sub.href
                                ? "bg-warm text-espresso font-semibold"
                                : "text-muted hover:text-ink hover:bg-warm/50"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenus}
                  className={`block px-2 py-3 text-sm font-semibold ${
                    pathname === item.href
                      ? "text-espresso"
                      : "text-ink hover:text-espresso"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 flex flex-col gap-2 text-xs text-muted px-2">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-ink"
              >
                <Phone className="w-3.5 h-3.5 text-espresso" />
                {SITE_INFO.phoneDisplay}
              </a>
              <a
                href={`mailto:${SITE_INFO.email}`}
                className="inline-flex items-center gap-2 font-medium text-ink"
              >
                <Mail className="w-3.5 h-3.5 text-espresso" />
                {SITE_INFO.email}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

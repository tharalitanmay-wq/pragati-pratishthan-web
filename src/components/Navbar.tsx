"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";
import { FIVE_PILLARS } from "@/data/pillars";
import { PillarIcon } from "@/components/PillarIcon";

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
  const [mobilePillarExpanded, setMobilePillarExpanded] = useState<
    string | null
  >(null);
  const [hoveredPillarSlug, setHoveredPillarSlug] = useState<string>(
    FIVE_PILLARS[0].slug
  );

  const mobileOpen = mobileOpenForPath === pathname;
  const activeDropdownLabel =
    openDropdown?.path === pathname ? openDropdown.label : null;
  const pillarsOpen = activeDropdownLabel === "Our 5 Pillars";
  const isPillarsActive = pathname.startsWith("/pillars");

  const activePreviewPillar =
    FIVE_PILLARS.find((p) => p.slug === hoveredPillarSlug) ?? FIVE_PILLARS[0];

  const closeMenus = () => {
    setMobileOpenForPath(null);
    setOpenDropdown(null);
    setMobileExpanded(null);
    setMobilePillarExpanded(null);
  };

  const isRouteActive = (href: string, children?: { href: string }[]) => {
    if (href === "/" && pathname === "/") return true;
    if (href !== "/" && pathname.startsWith(href)) return true;
    return children?.some((c) => pathname.startsWith(c.href)) ?? false;
  };

  const navBeforePillars = NAV_ITEMS.slice(0, 3); // Home, About, Our Work
  const navAfterPillars = NAV_ITEMS.slice(3); // Stories, Get Involved, Contact

  const renderDesktopNavItem = (item: (typeof NAV_ITEMS)[number]) => {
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
            className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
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
        className={`px-2.5 xl:px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
          active
            ? "text-espresso border-espresso"
            : "text-ink border-transparent hover:text-espresso"
        }`}
      >
        {item.label}
      </Link>
    );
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
              <Mail
                className="w-3.5 h-3.5 shrink-0 text-peach"
                aria-hidden="true"
              />
              <span className="truncate">{SITE_INFO.email}</span>
            </a>
            <a
              href={SITE_INFO.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors shrink-0"
            >
              <Phone
                className="w-3.5 h-3.5 shrink-0 text-peach"
                aria-hidden="true"
              />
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
      <div
        className="relative"
        onMouseLeave={() => {
          if (pillarsOpen) setOpenDropdown(null);
        }}
      >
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
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            >
              {navBeforePillars.map(renderDesktopNavItem)}

              {/* Our 5 Pillars Mega-Menu Trigger — Positioned in Main Top Navbar */}
              <div
                onMouseEnter={() =>
                  setOpenDropdown({ label: "Our 5 Pillars", path: pathname })
                }
              >
                <button
                  type="button"
                  aria-expanded={pillarsOpen}
                  aria-haspopup="true"
                  onClick={() =>
                    setOpenDropdown(
                      pillarsOpen
                        ? null
                        : { label: "Our 5 Pillars", path: pathname }
                    )
                  }
                  className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors border-b-2 ${
                    pillarsOpen
                      ? "bg-white text-[#8f6203] border-[#e0a526] rounded-t-sm"
                      : isPillarsActive
                      ? "text-espresso border-espresso"
                      : "text-ink border-transparent hover:text-[#8f6203]"
                  }`}
                >
                  <span>Our 5 Pillars</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${
                      pillarsOpen ? "rotate-180 text-[#d99b18]" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {navAfterPillars.map(renderDesktopNavItem)}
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

        {/* Desktop "Our 5 Pillars" Mega-Menu Panel (Styled after Seva Sahayog "Our Programs" screenshot) */}
        {pillarsOpen && (
          <div className="hidden lg:block absolute left-0 right-0 top-full z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-white border border-[#dce6ec] border-b-4 border-b-[#e0a526] rounded-b-md shadow-xl overflow-hidden max-h-[calc(100vh-7.5rem)] overflow-y-auto">
                <div className="grid grid-cols-5 xl:grid-cols-6 divide-x divide-[#eef3f6] p-6 gap-5">
                  {/* Level 1 -> Level 2 & Level 3 Columns */}
                  {FIVE_PILLARS.map((pillar, idx) => {
                    const isPillarCurrent =
                      pathname === `/pillars/${pillar.slug}`;
                    return (
                      <div
                        key={pillar.id}
                        onMouseEnter={() => setHoveredPillarSlug(pillar.slug)}
                        className="pl-4 first:pl-0 flex flex-col justify-between"
                      >
                        <div>
                          <Link
                            href={`/pillars/${pillar.slug}`}
                            onClick={closeMenus}
                            className="group flex items-start gap-2.5 pb-3 border-b border-[#eef3f6]"
                          >
                            <span className="mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e] shrink-0 group-hover:border-[#e0a526] transition-colors">
                              <PillarIcon
                                name={pillar.icon}
                                className="w-4 h-4"
                              />
                            </span>
                            <div>
                              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#8f6203]">
                                {idx + 1}. Pillar
                              </span>
                              <span
                                className={`block font-serif-display font-bold text-base leading-snug group-hover:text-[#8f6203] transition-colors ${
                                  isPillarCurrent
                                    ? "text-[#8f6203]"
                                    : "text-[#102a43]"
                                }`}
                              >
                                {pillar.title}
                              </span>
                            </div>
                          </Link>

                          {/* Level 3 Numbered Initiatives List */}
                          <ul className="mt-3 space-y-2">
                            {pillar.initiatives.map((item) => (
                              <li key={item.number}>
                                <Link
                                  href={`/pillars/${pillar.slug}?initiative=${item.number}#initiatives`}
                                  onClick={closeMenus}
                                  className="group/item flex items-start gap-1.5 text-[13px] font-medium text-[#19394b] hover:text-[#102a43] transition-colors leading-snug"
                                >
                                  <ChevronRight
                                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#d99b18] group-hover/item:translate-x-0.5 transition-transform"
                                    aria-hidden="true"
                                  />
                                  <span className="group-hover/item:underline underline-offset-2 decoration-[#e0a526]">
                                    {item.number}.{" "}
                                    {item.title.replace(/:$/, "")}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 pt-2.5 border-t border-[#f3f6f8]">
                          <Link
                            href={`/pillars/${pillar.slug}`}
                            onClick={closeMenus}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#8f6203] hover:text-[#102a43] transition-colors"
                          >
                            <span>Open Pillar</span>
                            <ArrowRight
                              className="w-3 h-3"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    );
                  })}

                  {/* Featured Field Preview Column (xl+) matching Screenshot's Success Story Photo Panel */}
                  <div className="hidden xl:flex pl-5 flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 pb-3 border-b border-[#eef3f6]">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-sm border border-[#f0d89e] bg-[#fdf6e4] text-[#b87e0e] shrink-0">
                          <PillarIcon
                            name={activePreviewPillar.icon}
                            className="w-4 h-4"
                          />
                        </span>
                        <span className="font-serif-display font-bold text-base text-[#102a43]">
                          Field Highlight
                        </span>
                      </div>

                      <Link
                        href={`/pillars/${activePreviewPillar.slug}`}
                        onClick={closeMenus}
                        className="group block mt-3.5"
                      >
                        <div className="relative aspect-[16/10] w-full rounded-sm overflow-hidden border border-[#dce6ec] bg-[#f4f8fa]">
                          <Image
                            src={activePreviewPillar.coverImage}
                            alt={activePreviewPillar.coverImageAlt}
                            fill
                            sizes="220px"
                            className={`object-cover ${
                              activePreviewPillar.coverObjectPosition ??
                              "object-center"
                            } transition-transform duration-300 group-hover:scale-[1.03]`}
                          />
                        </div>
                        <p className="mt-2.5 text-xs font-bold uppercase tracking-wider text-[#8f6203]">
                          {activePreviewPillar.title}
                        </p>
                        <p className="mt-0.5 text-xs font-semibold text-[#102a43] leading-snug">
                          {activePreviewPillar.subtitle}
                        </p>
                      </Link>
                    </div>

                    <div className="mt-4 pt-2.5 border-t border-[#f3f6f8]">
                      <Link
                        href="/pillars"
                        onClick={closeMenus}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#102a43] hover:text-[#8f6203] transition-colors"
                      >
                        <span>All 5 Pillars Overview</span>
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Mega-Menu Bottom Bar */}
                <div className="px-6 py-2.5 bg-[#fafcfd] border-t border-[#eef3f6] flex items-center justify-between text-xs">
                  <span className="text-[#4a6270]">
                    Select a pillar to open its dedicated page, or click any
                    numbered initiative for full details.
                  </span>
                  <Link
                    href="/pillars"
                    onClick={closeMenus}
                    className="inline-flex items-center gap-1.5 font-bold text-[#102a43] hover:text-[#8f6203] transition-colors"
                  >
                    <span>View All 5 Pillars</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-white shadow-lg max-h-[calc(100vh-7rem)] overflow-y-auto">
          <nav
            aria-label="Mobile navigation"
            className="max-w-7xl mx-auto px-4 py-4 divide-y divide-line"
          >
            {navBeforePillars.map((item) => {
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

            {/* Mobile Accordion for "Our 5 Pillars" (Levels 1 -> 2 -> 3) */}
            <div className="py-1">
              <button
                type="button"
                onClick={() =>
                  setMobileExpanded(
                    mobileExpanded === "Our 5 Pillars" ? null : "Our 5 Pillars"
                  )
                }
                aria-expanded={mobileExpanded === "Our 5 Pillars"}
                className="w-full flex items-center justify-between px-2 py-3 text-left text-sm font-semibold text-[#102a43]"
              >
                <span>Our 5 Pillars</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#d99b18] transition-transform ${
                    mobileExpanded === "Our 5 Pillars" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {mobileExpanded === "Our 5 Pillars" && (
                <div className="pl-3 pb-3 space-y-1.5">
                  <Link
                    href="/pillars"
                    onClick={closeMenus}
                    className={`block px-3 py-2 rounded-sm text-sm font-bold ${
                      pathname === "/pillars"
                        ? "bg-[#fdf6e4] text-[#8f6203]"
                        : "text-[#8f6203] hover:bg-[#fafcfd]"
                    }`}
                  >
                    All 5 Pillars Overview
                  </Link>

                  {FIVE_PILLARS.map((pillar, idx) => {
                    const isSubOpen = mobilePillarExpanded === pillar.slug;
                    return (
                      <div
                        key={pillar.id}
                        className="rounded-sm border border-[#eef3f6] bg-[#fafcfd]"
                      >
                        <div className="flex items-center justify-between">
                          <Link
                            href={`/pillars/${pillar.slug}`}
                            onClick={closeMenus}
                            className="flex-1 flex items-center gap-2 px-3 py-2.5 text-sm font-semibold text-[#102a43]"
                          >
                            <span className="text-[#8f6203]">{idx + 1}.</span>
                            <span>{pillar.title}</span>
                          </Link>
                          <button
                            type="button"
                            aria-expanded={isSubOpen}
                            aria-label={`Show initiatives in ${pillar.title}`}
                            onClick={() =>
                              setMobilePillarExpanded(
                                isSubOpen ? null : pillar.slug
                              )
                            }
                            className="p-2.5 text-[#4a6270] hover:text-[#102a43]"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                isSubOpen ? "rotate-180 text-[#d99b18]" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        {isSubOpen && (
                          <ul className="px-3 pb-2.5 pt-1 space-y-1 border-t border-[#eef3f6] bg-white">
                            {pillar.initiatives.map((item) => (
                              <li key={item.number}>
                                <Link
                                  href={`/pillars/${pillar.slug}?initiative=${item.number}#initiatives`}
                                  onClick={closeMenus}
                                  className="flex items-start gap-1.5 py-1 text-xs font-medium text-[#19394b] hover:text-[#8f6203]"
                                >
                                  <ChevronRight
                                    className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#d99b18]"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    {item.number}.{" "}
                                    {item.title.replace(/:$/, "")}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {navAfterPillars.map((item) => (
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
            ))}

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

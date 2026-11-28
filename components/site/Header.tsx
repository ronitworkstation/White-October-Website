"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CaretDown, List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { NavTabsIndicators, useNavTabs } from "@/components/ui/NavTabs";
import { site, whatsappHref } from "@/content/site";
import { solutions } from "@/content/solutions";

// Floating nav pill (Wispr structure): logo left, nav centre, primary CTA (site.cta) right.
// Hides while scrolling down past the hero, returns on scroll up, so content gets the full screen.
export function Header() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solOpen, setSolOpen] = useState(false);
  const solRef = useRef<HTMLLIElement>(null);
  const lenis = useLenis(({ scroll, direction }) => {
    const past = scroll > 160;
    setScrolled(scroll > 24);
    setHidden(past && direction === 1 && !menuOpen && !solOpen);
  });

  // Any navigation closes the menus. The page-transition curtain (components/motion/PageCurtain.tsx) takes over
  // link clicks before a link's own onClick runs, so it announces the navigation up front; the pathname change
  // covers the rest (browser back/forward).
  const pathname = usePathname();
  useEffect(() => {
    const shut = () => {
      setMenuOpen(false);
      setSolOpen(false);
    };
    window.addEventListener("wo:navigate", shut);
    return () => window.removeEventListener("wo:navigate", shut);
  }, []);
  useEffect(() => {
    setMenuOpen(false); // eslint-disable-line react-hooks/set-state-in-effect
    setSolOpen(false);
  }, [pathname]);

  // Which nav item is "current" (orange underline): the page you are on, or on the home page the section in
  // the middle of the screen. Nothing on the hero.
  const [section, setSection] = useState<string | null>(null);
  useEffect(() => {
    if (pathname !== "/") return;
    const ids = site.nav.map((n) => n.href.split("#")[1]).filter(Boolean) as string[];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setSection(e.target.id);
          else setSection((cur) => (cur === e.target.id ? null : cur));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  const activeKey =
    site.nav.find((n) =>
      n.href.startsWith("/#")
        ? pathname === "/" && section === n.href.slice(2)
        : pathname === n.href || ("hasMenu" in n && pathname.startsWith("/solutions/")),
    )?.label ?? (pathname.startsWith("/solutions/") ? "Solutions" : null);
  const navRef = useRef<HTMLUListElement>(null);
  const tabs = useNavTabs(navRef, activeKey);

  // A reload can restore the page mid-scroll before Lenis emits anything: start from the real position.
  useEffect(() => {
    const id = requestAnimationFrame(() => setScrolled(window.scrollY > 24));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (menuOpen) lenis?.stop();
    else lenis?.start();
  }, [menuOpen, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSolOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (solRef.current && !solRef.current.contains(e.target as Node)) setSolOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onClick);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 transition-transform duration-500 ease-out-expo md:px-6 md:pt-5 ${
          hidden ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div
          // At the top the pill dissolves into the hero photo (logo and links sit straight on its white floor);
          // once the page moves it becomes a solid white pill again, so it reads over any section.
          className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-full border-2 pl-5 pr-2 transition-[background-color,border-color] duration-500 ease-out-expo md:pl-6 ${
            scrolled ? "border-ink bg-white" : "border-transparent bg-transparent"
          }`}
        >
          {/* Portrait logo: full size on the hero's white floor, scaled into the pill once the page moves */}
          <Link href="/" aria-label="White October home" className="relative block h-[60px] w-[53px] shrink-0 md:h-[84px] md:w-[74px]">
            <span
              className={`absolute inset-0 origin-left transition-transform duration-500 ease-out-expo ${
                scrolled ? "scale-[0.85] md:scale-[0.62]" : ""
              }`}
            >
              <Logo variant="portrait-black" height={84} priority className="h-full w-auto" />
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul ref={navRef} className="relative flex items-center gap-1">
              <NavTabsIndicators {...tabs} />
              {site.nav.map((item) =>
                "hasMenu" in item && item.hasMenu ? (
                  <li key={item.label} className="relative" ref={solRef} onMouseLeave={() => setSolOpen(false)}>
                    <button
                      type="button"
                      aria-expanded={solOpen}
                      aria-controls="solutions-menu"
                      // Mouse: hover already opened it, so a click keeps it open. Keyboard (detail 0): toggle.
                      onClick={(e) => setSolOpen((v) => (e.detail === 0 ? !v : true))}
                      onMouseEnter={() => setSolOpen(true)}
                      data-nav-tab={item.label}
                      aria-current={activeKey === item.label ? (pathname === "/" ? "location" : "page") : undefined}
                      className="relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium text-ink"
                    >
                      {item.label}
                      <CaretDown
                        size={14}
                        weight="bold"
                        className={`transition-transform duration-300 ${solOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    <div
                      id="solutions-menu"
                      className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-300 ease-out-expo ${
                        solOpen
                          ? "visible pointer-events-auto translate-y-0 opacity-100"
                          : "invisible pointer-events-none -translate-y-2 opacity-0"
                      }`}
                    >
                      <ul className="grid grid-cols-2 gap-2 rounded-[28px] border-2 border-ink bg-white p-3">
                        {solutions.map((s) => (
                          <li key={s.slug}>
                            <Link
                              href={`/solutions/${s.slug}`}
                              onClick={() => setSolOpen(false)}
                              className="group block rounded-[20px] p-4 transition-colors hover:bg-panel"
                            >
                              <span className="flex items-center justify-between text-[17px] font-bold leading-tight text-ink">
                                <span>
                                  {s.titleBold} <span className="font-normal">{s.titleRest}</span>
                                </span>
                                <ArrowUpRight
                                  size={16}
                                  weight="bold"
                                  className="text-ink opacity-0 transition-opacity group-hover:opacity-100"
                                />
                              </span>
                              <span className="mt-1 block text-[14px] leading-snug text-grey-ink">{s.short}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ) : (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      data-nav-tab={item.label}
                      aria-current={activeKey === item.label ? (pathname === "/" ? "location" : "page") : undefined}
                      className="relative block rounded-full px-4 py-2 text-[15px] font-medium text-ink"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ButtonLink href={site.cta.href} className="max-sm:hidden">
              {site.cta.label}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink bg-white text-ink lg:hidden"
            >
              <List size={20} weight="bold" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu: a full-screen dark chamber */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`fixed inset-0 z-50 flex flex-col bg-black text-white transition-[opacity,transform,visibility] duration-500 ease-out-expo lg:hidden ${
          menuOpen ? "visible pointer-events-auto opacity-100" : "invisible pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <div className="flex h-[88px] items-center justify-between px-6">
          <Logo variant="portrait-white" height={56} />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-white"
          >
            <X size={20} weight="bold" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-8" data-lenis-prevent>
          <p className="mb-3 mt-4 text-[13px] uppercase tracking-[0.14em] text-grey-soft">Solutions</p>
          <ul className="space-y-1">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/solutions/${s.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="block py-2 text-[28px] font-bold leading-tight"
                >
                  {s.titleBold} <span className="font-normal">{s.titleRest}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 space-y-1 border-t border-line pt-6">
            {site.nav
              .filter((n) => !("hasMenu" in n))
              .map((n) => (
                <li key={n.label}>
                  <Link href={n.href} onClick={() => setMenuOpen(false)} className="block py-2 text-[22px]">
                    {n.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
        <div className="grid grid-cols-2 gap-3 border-t border-line p-6">
          <ButtonLink href={site.cta.href} size="lg" onClick={() => setMenuOpen(false)} className="w-full">
            {site.cta.label}
          </ButtonLink>
          <ButtonLink href={whatsappHref()} variant="outline-light" size="lg" target="_blank" rel="noopener" className="w-full">
            WhatsApp
          </ButtonLink>
        </div>
      </div>
    </>
  );
}

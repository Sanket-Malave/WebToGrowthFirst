"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { useTheme } from "@/components/theme-provider";
import { nav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-line">
      <div className="glass">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link href="/" aria-label="WebToGrowth home" className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm text-muted transition hover:bg-fg/5 hover:text-fg",
                  pathname === item.href && "bg-fg/5 text-fg",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="hidden rounded-full px-3 py-2 text-xs font-semibold text-muted ring-1 ring-fg/10 md:inline"
              onClick={() => setLang((l) => (l === "EN" ? "HI" : "EN"))}
              aria-label="Language switch placeholder"
            >
              {lang}
            </button>
            <button
              type="button"
              onClick={toggle}
              className="rounded-full p-2 text-muted hover:bg-fg/5 hover:text-fg"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <div className="hidden sm:block">
              <ButtonLink href="/quote" className="!px-4 !py-2">
                Get Quote
              </ButtonLink>
            </div>
            <button
              type="button"
              className="rounded-full p-2 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-nav"
            className="container-page grid gap-1 pb-4 xl:hidden"
            aria-label="Mobile"
          >
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-3 text-sm hover:bg-fg/5"
              >
                {item.label}
              </Link>
            ))}
            <ButtonLink href="/quote" className="mt-2 w-full">
              Get Quote
            </ButtonLink>
          </nav>
        )}
      </div>
    </header>
  );
}

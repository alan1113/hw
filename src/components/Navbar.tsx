import { useState } from 'react';
import { Menu, X, Moon } from 'lucide-react';

const NAV_LINKS = [
  { href: '#origins', label: 'Origins' },
  { href: '#traditions', label: 'Two Editions' },
  { href: '#roles', label: 'Role Codex' },
  { href: '#flow', label: 'Game Flow' },
  { href: '#strategy', label: 'Strategy & Terms' },
  { href: '#quiz', label: 'Quick Quiz' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1A1917]/12 bg-[#FAF7F2]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#1A1917] transition-opacity hover:opacity-80"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1A1917]/15 bg-[#1A1917] text-[#FAF7F2]">
            <Moon className="h-4 w-4" />
          </span>
          <div className="leading-tight">
            <span className="font-editorial block text-base font-bold tracking-tight">
              Werewolf
            </span>
            <span className="font-mono block text-[10px] uppercase tracking-[0.16em] text-[#57534E]">
              Field Guide · 狼人殺
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-[#57534E] transition-colors hover:text-[#1A1917]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#flow"
            className="inline-flex items-center whitespace-nowrap rounded-full border border-[#1A1917] bg-[#1A1917] px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FAF7F2] transition-colors hover:bg-[#B91C1C] hover:border-[#B91C1C]"
          >
            Simulate a Round
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-[#1A1917]/15 p-2 text-[#1A1917] lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#1A1917]/10 bg-[#FAF7F2] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-[#1A1917] hover:bg-[#F1ECE3]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

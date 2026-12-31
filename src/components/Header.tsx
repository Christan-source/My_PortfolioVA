import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline">
      <div className="max-w-5xl mx-auto px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="font-title text-title-md text-on-surface whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
        >
          {PROFILE.name}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-md text-on-surface-variant whitespace-nowrap shrink-0 hover:text-on-surface transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          className="md:hidden inline-flex items-center justify-center rounded border border-outline bg-surface text-on-surface p-2 transition-colors duration-state-change ease-state-change hover:bg-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-h-[40px] min-w-[40px]"
        >
          {menuOpen ? (
            <X className="w-5 h-5" aria-hidden="true" />
          ) : (
            <Menu className="w-5 h-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-outline bg-surface px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="py-2 font-label text-label-md text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change min-h-[44px] flex items-center"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

import { memo, useState } from 'react';
import { BRAND_ASSETS, NAV_ITEMS, NavigationContext, PageId } from '../data/kilalidusData';
import { MaterialIcon } from './MaterialIcon';
import { ResilientImage } from './ResilientImage';

interface HeaderProps {
  activePage: PageId;
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId, context?: NavigationContext) => void;
}

export const Header = memo(function Header({
  activePage,
  isDark,
  onToggleTheme,
  onNavigate,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (page: PageId, context?: NavigationContext) => {
    setMobileMenuOpen(false);
    onNavigate(page, context);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/80 dark:bg-dark-surface-container-lowest/85 backdrop-blur-xl border-b border-light-outline-variant/75 dark:border-dark-outline-variant/75 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-6">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary rounded"
          aria-label="Kilalidus Home"
        >
          <ResilientImage
            src={isDark ? BRAND_ASSETS.darkLogo : BRAND_ASSETS.headerLogo}
            alt="Kilalidus — Web Developer & Fullstack Developer"
            className="h-11 md:h-12 w-auto object-contain"
            variant="logo"
            eager
          />
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={
                  isActive
                    ? 'font-label text-label-lg text-brand-navy dark:text-dark-on-surface border-b-2 border-brand-amber py-1 whitespace-nowrap shrink-0'
                    : 'font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-brand-navy dark:hover:text-white transition-colors duration-state-change ease-state-change py-1 whitespace-nowrap shrink-0'
                }
              >
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest/90 dark:bg-dark-surface-container text-brand-navy dark:text-dark-primary hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary cursor-pointer"
          >
            <MaterialIcon
              name={isDark ? 'light_mode' : 'dark_mode'}
              className="text-title-lg"
            />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('contact', { goal: 'call' })}
            className="inline-flex items-center justify-center gap-2 px-4 md:px-5 py-2.5 rounded bg-brand-navy dark:bg-light-secondary-container text-white dark:text-light-on-secondary-container font-label text-label-lg transition-all duration-state-change ease-state-change hover:bg-light-primary dark:hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary dark:focus-visible:ring-dark-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-dark-surface whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book a Discovery Call</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
          >
            <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-headline-md" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest px-4 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <a
                key={item.id}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={
                  isActive
                    ? 'px-3 py-2.5 rounded font-label text-label-lg text-light-primary dark:text-dark-primary bg-light-surface-container dark:bg-dark-surface-container-high'
                    : 'px-3 py-2.5 rounded font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-white hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container'
                }
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
});

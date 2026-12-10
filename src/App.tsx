import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { NextGenBackground } from './components/NextGenBackground';
import { QuickContactFab } from './components/QuickContactFab';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { SeoHead } from './components/SeoHead';
import { NAV_ITEMS, NavigationContext, PageId } from './data/kilalidusData';
import { HomePage } from './pages/HomePage';

// Lazy-load secondary routes to minimize initial JS parse, compile, and RAM usage
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

const THEME_STORAGE_KEY = 'kilalidus-theme-pref';

function getPageFromPathname(pathname: string): PageId {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const matched = NAV_ITEMS.find((item) => item.path === normalized);
  return matched ? matched.id : 'home';
}

function getInitialDarkState(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light') return false;
    if (stored === 'dark') return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    getPageFromPathname(window.location.pathname)
  );
  const [navContext, setNavContext] = useState<NavigationContext | undefined>(undefined);
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkState);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPathname(window.location.pathname));
      setNavContext(undefined);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleNavigate = useCallback((page: PageId, context?: NavigationContext) => {
    const targetItem = NAV_ITEMS.find((item) => item.id === page);
    if (targetItem && window.location.pathname !== targetItem.path) {
      window.history.pushState({}, '', targetItem.path);
    }
    setActivePage(page);
    setNavContext(context);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col text-light-on-surface dark:text-dark-on-surface font-body antialiased transition-colors duration-200">
      <SeoHead activePage={activePage} />
      <NextGenBackground isDark={isDark} />
      <ScrollProgressBar routeKey={activePage} />
      <CustomCursor />

      <div className="relative z-10 min-h-screen flex flex-col">
        <Header
          activePage={activePage}
          isDark={isDark}
          onToggleTheme={handleToggleTheme}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          {activePage === 'home' && <HomePage onNavigate={handleNavigate} isDark={isDark} />}
          {activePage !== 'home' && (
            <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
              {activePage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
              {activePage === 'work' && (
                <WorkPage
                  onNavigate={handleNavigate}
                  highlightCaseId={navContext?.highlightCaseId}
                  isDark={isDark}
                />
              )}
              {activePage === 'about' && <AboutPage onNavigate={handleNavigate} />}
              {activePage === 'contact' && <ContactPage initialContext={navContext} />}
            </Suspense>
          )}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      <QuickContactFab onNavigate={handleNavigate} />
    </div>
  );
}

import { BRAND_ASSETS, NAV_ITEMS, NavigationContext, PageId } from '../data/kilalidusData';
import { ResilientImage } from './ResilientImage';
import { ScrollReveal } from './ScrollReveal';

interface FooterProps {
  onNavigate: (page: PageId, context?: NavigationContext) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="luxury-monolith luxury-hairline-top text-light-inverse-on-surface border-x-0 border-b-0">
      <ScrollReveal direction="up" duration={1100} distance={24}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="self-start rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dark-primary"
            >
              <ResilientImage
                src={BRAND_ASSETS.darkLogo}
                alt="Kilalidus — Web Developer & Fullstack Developer"
                className="h-12 w-auto object-contain"
                variant="logo"
              />
            </a>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-sm">
              Build • Develop • Innovate. Full-stack software engineering, custom web applications, and cloud architecture.
            </p>
          </div>

          <div className="md:col-span-4 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-dark-on-surface">Navigation</h3>
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  className="font-body text-body-md text-dark-on-surface-variant hover:text-light-inverse-on-surface transition-colors duration-state-change"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 flex flex-col gap-3">
            <h3 className="font-label text-label-md text-dark-on-surface">Direct Contact</h3>
            <a
              href="mailto:hello@kilalidus.dev"
              className="font-mono text-mono-md text-dark-primary hover:underline self-start"
            >
              hello@kilalidus.dev
            </a>
            <p className="font-body text-body-sm text-dark-on-surface-variant">
              Response within 1 business day
            </p>
          </div>
        </div>
      </ScrollReveal>

      <div className="border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            © 2026 Kilalidus. All rights reserved.
          </span>
          <span className="font-mono text-mono-sm text-dark-on-surface-variant">
            Software &amp; Full-Stack Web Engineering
          </span>
        </div>
      </div>
    </footer>
  );
}

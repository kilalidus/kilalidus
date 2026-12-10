import { useEffect } from 'react';
import {
  CASE_STUDIES,
  DELIVERY_STEPS,
  ENGINEERING_FAQS,
  PAGE_SEO,
  PageId,
  SERVICE_PILLARS,
} from '../data/kilalidusData';

interface SeoHeadProps {
  activePage: PageId;
}

function upsertMetaTag(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function buildRouteJsonLd(activePage: PageId, origin: string, canonicalUrl: string) {
  const seo = PAGE_SEO[activePage];
  const orgId = `${origin}/#organization`;
  const websiteId = `${origin}/#website`;

  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];

  if (activePage !== 'home') {
    const labelMap: Record<Exclude<PageId, 'home'>, string> = {
      services: 'Services',
      work: 'Work & Case Studies',
      about: 'About',
      contact: 'Contact',
    };
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: labelMap[activePage],
      item: canonicalUrl,
    });
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      isPartOf: { '@id': websiteId },
      about: { '@id': orgId },
      inLanguage: 'en',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: breadcrumbItems,
    },
  ];

  if (activePage === 'services') {
    graph.push(
      {
        '@type': 'OfferCatalog',
        name: 'Kilalidus Full-Stack Engineering Services',
        itemListElement: SERVICE_PILLARS.map((pillar, index) => ({
          '@type': 'Offer',
          position: index + 1,
          itemOffered: {
            '@type': 'Service',
            name: pillar.title,
            description: pillar.description,
            serviceType: pillar.stack,
            provider: { '@id': orgId },
            areaServed: 'Worldwide',
          },
        })),
      },
      {
        '@type': 'HowTo',
        name: 'How Kilalidus Delivers Production Software',
        description:
          'Four-stage senior engineering workflow from technical specification through zero-downtime production launch.',
        step: DELIVERY_STEPS.map((step, index) => ({
          '@type': 'HowToStep',
          position: index + 1,
          name: step.title,
          text: step.description,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: ENGINEERING_FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      }
    );
  }

  if (activePage === 'work') {
    graph.push({
      '@type': 'CollectionPage',
      '@id': `${canonicalUrl}#collection`,
      name: 'Kilalidus Shipped Systems & Case Studies',
      description: seo.description,
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: CASE_STUDIES.map((study, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: study.title,
            applicationCategory:
              study.id === 'filmpora-global-cinema'
                ? 'EntertainmentApplication'
                : study.category === 'ecommerce'
                  ? 'ShoppingApplication'
                  : study.category === 'cloud'
                    ? 'DeveloperApplication'
                    : 'BusinessApplication',
            operatingSystem: 'Web, iOS, Android',
            description: study.fullSummary,
            url: study.liveUrl ?? canonicalUrl,
            image: study.image.startsWith('http') ? study.image : `${origin}${study.image}`,
            creator: { '@id': orgId },
            keywords: study.stack.join(', '),
          },
        })),
      },
    });
  }

  if (activePage === 'about') {
    graph.push({
      '@type': 'AboutPage',
      '@id': `${canonicalUrl}#about`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      mainEntity: { '@id': orgId },
    });
  }

  if (activePage === 'contact') {
    graph.push({
      '@type': 'ContactPage',
      '@id': `${canonicalUrl}#contact`,
      url: canonicalUrl,
      name: seo.title,
      description: seo.description,
      mainEntity: {
        '@type': 'Organization',
        '@id': orgId,
        name: 'Kilalidus',
        email: 'hello@kilalidus.dev',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'sales',
          email: 'hello@kilalidus.dev',
          availableLanguage: ['English', 'Amharic'],
          areaServed: 'Worldwide',
        },
      },
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function SeoHead({ activePage }: SeoHeadProps) {
  useEffect(() => {
    const seo = PAGE_SEO[activePage];
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${seo.path}`;
    const ogImageUrl = `${origin}/assets/og-card.jpg`;

    document.title = seo.title;

    upsertCanonicalLink(canonicalUrl);
    upsertMetaTag('name', 'description', seo.description);
    upsertMetaTag('name', 'keywords', seo.keywords);

    // OpenGraph tags
    upsertMetaTag('property', 'og:type', 'website');
    upsertMetaTag('property', 'og:site_name', 'Kilalidus');
    upsertMetaTag('property', 'og:title', seo.title);
    upsertMetaTag('property', 'og:description', seo.description);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:image', ogImageUrl);
    upsertMetaTag('property', 'og:image:width', '1200');
    upsertMetaTag('property', 'og:image:height', '630');
    upsertMetaTag(
      'property',
      'og:image:alt',
      'Kilalidus — Full-Stack Software & Web Systems Engineered to Scale'
    );

    // Twitter / X Card tags
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', seo.title);
    upsertMetaTag('name', 'twitter:description', seo.description);
    upsertMetaTag('name', 'twitter:url', canonicalUrl);
    upsertMetaTag('name', 'twitter:image', ogImageUrl);
    upsertMetaTag(
      'name',
      'twitter:image:alt',
      'Kilalidus — Full-Stack Software & Web Systems Engineered to Scale'
    );

    // Dynamic Route-Specific Schema.org JSON-LD
    const scriptId = 'kilalidus-route-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(buildRouteJsonLd(activePage, origin, canonicalUrl));
  }, [activePage]);

  return null;
}

'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Home, ChevronRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  title: 'Features',
  subtitle: 'Comprehensive warehouse management solutions designed for modern businesses',
  description:
    'Discover how our ERP platform transforms warehouse operations with intelligent automation, real-time tracking, and seamless integration capabilities.',
  showBackButton: true,
  backButtonText: 'Back to Home',
  backButtonHref: '/',
  showBreadcrumbs: true,
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' },
  ],
  ctaText: 'Get Started',
  ctaHref: '/contact',
  showCta: true,
  badge: 'Enterprise Ready',
  showBadge: true,
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handleBackClick = () => {
    navigate(config.backButtonHref);
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleBreadcrumbClick = (href: string) => {
    navigate(href);
  };

  return (
    <section id="page-header" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          {config.showBackButton && (
            <div className="mb-8">
              <Button
                variant="ghost"
                onClick={handleBackClick}
                data-editable-href="backButtonHref"
                data-href={config.backButtonHref}
                className="text-muted-foreground hover:text-foreground hover:bg-accent transition-colors duration-200 -ml-4"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span data-editable="backButtonText">{config.backButtonText}</span>
              </Button>
            </div>
          )}

          {/* Breadcrumbs */}
          {config.showBreadcrumbs && (
            <nav className="mb-8" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-2 text-sm text-muted-foreground">
                {config.breadcrumbs.map((crumb, idx) => (
                  <li key={idx} className="flex items-center">
                    {idx === 0 && <Home className="w-4 h-4 mr-2" />}
                    {idx < config.breadcrumbs.length - 1 ? (
                      <button
                        onClick={() => handleBreadcrumbClick(crumb.href)}
                        data-editable-href={`breadcrumbs[${idx}].href`}
                        data-href={crumb.href}
                        className="hover:text-foreground transition-colors duration-200"
                      >
                        <span data-editable={`breadcrumbs[${idx}].label`}>{crumb.label}</span>
                      </button>
                    ) : (
                      <span
                        className="text-foreground font-medium"
                        data-editable={`breadcrumbs[${idx}].label`}
                      >
                        {crumb.label}
                      </span>
                    )}
                    {idx < config.breadcrumbs.length - 1 && (
                      <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          )}

          {/* Header Content */}
          <div className="text-center lg:text-left">
            {/* Badge */}
            {config.showBadge && (
              <div className="mb-6">
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors duration-200"
                >
                  <span data-editable="badge">{config.badge}</span>
                </Badge>
              </div>
            )}

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span data-editable="title">{config.title}</span>
            </h1>

            {/* Subtitle */}
            <p className="text-xl sm:text-2xl text-muted-foreground mb-6 leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            {/* Description */}
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto lg:mx-0">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Button */}
            {config.showCta && (
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button
                  size="lg"
                  onClick={handleCtaClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Border */}
      <div className="mt-16 sm:mt-20 lg:mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-border"></div>
        </div>
      </div>
    </section>
  );
}

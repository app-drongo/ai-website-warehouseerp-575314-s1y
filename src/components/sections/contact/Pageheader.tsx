'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Home, ChevronRight } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PAGE_HEADER = {
  title: 'Contact Us',
  subtitle: 'Get in touch with our warehouse management experts',
  description:
    'Ready to transform your warehouse operations? Our team is here to help you implement the perfect ERP solution for your business needs.',
  breadcrumbs: [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ],
  badge: 'Get Started Today',
  ctaText: 'Schedule Demo',
  ctaHref: '/demo',
  secondaryCtaText: 'View Features',
  secondaryCtaHref: '/features',
  backgroundPattern: true,
} as const;

type PageHeaderProps = Partial<typeof DEFAULT_PAGE_HEADER>;

export default function Pageheader(props: PageHeaderProps) {
  const config = { ...DEFAULT_PAGE_HEADER, ...props };
  const navigate = useSmartNavigation();

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handleBreadcrumbClick = (href: string) => {
    navigate(href);
  };

  return (
    <section
      id="page-header"
      className="relative bg-background text-foreground py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Background Pattern */}
      {config.backgroundPattern && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(120,119,198,0.1),transparent_50%)]" />
        </div>
      )}

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumbs */}
          <nav
            className="flex items-center space-x-2 text-sm text-muted-foreground mb-8"
            aria-label="Breadcrumb"
          >
            {config.breadcrumbs.map((crumb, idx) => (
              <div key={idx} className="flex items-center">
                {idx === 0 && <Home className="w-4 h-4 mr-2" />}
                {idx === 0 ? (
                  <button
                    onClick={() => handleBreadcrumbClick(crumb.href)}
                    className="hover:text-foreground transition-colors duration-200"
                    data-editable-href={`breadcrumbs[${idx}].href`}
                    data-href={crumb.href}
                  >
                    <span data-editable={`breadcrumbs[${idx}].label`}>{crumb.label}</span>
                  </button>
                ) : (
                  <>
                    <ChevronRight className="w-4 h-4 mx-2" />
                    <span
                      className="text-foreground font-medium"
                      data-editable={`breadcrumbs[${idx}].label`}
                    >
                      {crumb.label}
                    </span>
                  </>
                )}
              </div>
            ))}
          </nav>

          {/* Badge */}
          <div className="flex justify-center sm:justify-start mb-6">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors duration-200"
            >
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Content */}
          <div className="text-center sm:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span
                className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
                data-editable="title"
              >
                {config.title}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground font-medium mb-6 leading-relaxed">
              <span data-editable="subtitle">{config.subtitle}</span>
            </p>

            <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-3xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-start">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-lg hover:shadow-xl group"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={handleSecondaryClick}
                className="border-border hover:bg-accent hover:text-accent-foreground transition-all duration-200"
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Decorative Card */}
          <div className="mt-16 flex justify-center">
            <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-lg hover:shadow-xl transition-all duration-300 max-w-md">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-6 h-6 bg-primary rounded-full animate-pulse" />
                </div>
                <p className="text-sm text-muted-foreground">
                  Join 500+ companies already using our warehouse management solution
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

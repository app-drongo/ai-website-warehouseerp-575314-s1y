'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Package, BarChart3, Truck, Shield, Clock, Users } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Comprehensive Warehouse Management Features',
  subtitle: 'Everything you need to optimize your warehouse operations in one powerful platform',
  description:
    'Our ERP solution provides advanced tools for inventory tracking, order management, and operational efficiency.',
  features: [
    {
      id: 'inventory',
      icon: 'Package',
      title: 'Smart Inventory Management',
      description:
        'Real-time tracking, automated reordering, and intelligent stock optimization with barcode scanning.',
      benefits: ['Real-time stock levels', 'Automated alerts', 'Barcode integration'],
    },
    {
      id: 'analytics',
      icon: 'BarChart3',
      title: 'Advanced Analytics & Reporting',
      description:
        'Comprehensive dashboards and reports to track performance, identify trends, and optimize operations.',
      benefits: ['Custom dashboards', 'Performance metrics', 'Trend analysis'],
    },
    {
      id: 'shipping',
      icon: 'Truck',
      title: 'Shipping & Logistics',
      description:
        'Streamlined order fulfillment, carrier integration, and delivery tracking for efficient logistics.',
      benefits: ['Multi-carrier support', 'Automated routing', 'Delivery tracking'],
    },
    {
      id: 'security',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level security with role-based access, audit trails, and compliance management.',
      benefits: ['Role-based access', 'Audit trails', 'Compliance ready'],
    },
    {
      id: 'efficiency',
      icon: 'Clock',
      title: 'Operational Efficiency',
      description:
        'Workflow automation, task management, and process optimization to reduce manual work.',
      benefits: ['Workflow automation', 'Task scheduling', 'Process optimization'],
    },
    {
      id: 'collaboration',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Unified communication, task assignment, and team coordination tools for seamless operations.',
      benefits: ['Team messaging', 'Task assignment', 'Performance tracking'],
    },
  ],
  ctaTitle: 'Ready to Transform Your Warehouse Operations?',
  ctaDescription:
    'Join thousands of businesses already optimizing their warehouse management with our platform.',
  ctaText: 'Start Free Trial',
  ctaHref: '/contact',
  secondaryCtaText: 'View All Features',
  secondaryCtaHref: '/features',
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Package,
      BarChart3,
      Truck,
      Shield,
      Clock,
      Users,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Package;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-4">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
          <p className="text-lg text-muted-foreground">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-primary text-primary-foreground rounded-lg group-hover:scale-110 transition-transform duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <div>
                    <CardTitle className="text-xl mb-2">
                      <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                    </CardTitle>
                  </div>
                </div>
                <CardDescription className="text-muted-foreground text-base leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-2">
                  {feature.benefits.map((benefit, benefitIdx) => (
                    <div key={benefitIdx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                      <span
                        className="text-sm text-muted-foreground"
                        data-editable={`features[${idx}].benefits[${benefitIdx}]`}
                      >
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-primary text-primary-foreground rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4">
              <span data-editable="ctaTitle">{config.ctaTitle}</span>
            </h3>
            <p className="text-lg text-primary-foreground/90 mb-8">
              <span data-editable="ctaDescription">{config.ctaDescription}</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handleCtaClick}
                className="bg-background text-foreground hover:bg-background/90 shadow-lg"
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
              >
                <span data-editable="ctaText">{config.ctaText}</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSecondaryCtaClick}
                className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

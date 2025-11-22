'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Package,
  BarChart3,
  Truck,
  Shield,
  Zap,
  Users,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Features for Modern Warehouses',
  subtitle: 'Everything you need to streamline your warehouse operations and boost productivity',
  ctaText: 'Start Free Trial',
  ctaHref: '/contact',
  ctaTitle: 'Ready to Transform Your Warehouse Operations?',
  ctaDescription:
    'Join thousands of businesses already using our platform to optimize their warehouse management.',
  features: [
    {
      icon: 'Package',
      title: 'Smart Inventory Management',
      description:
        'Real-time tracking, automated reordering, and intelligent stock optimization to prevent stockouts and reduce carrying costs.',
      benefits: ['Real-time tracking', 'Automated alerts', 'Cost optimization'],
    },
    {
      icon: 'BarChart3',
      title: 'Advanced Analytics & Reporting',
      description:
        'Comprehensive dashboards and detailed reports to gain insights into warehouse performance and make data-driven decisions.',
      benefits: ['Custom dashboards', 'Performance metrics', 'Predictive analytics'],
    },
    {
      icon: 'Truck',
      title: 'Seamless Logistics Integration',
      description:
        'Connect with major shipping carriers and logistics providers for streamlined order fulfillment and delivery tracking.',
      benefits: ['Multi-carrier support', 'Automated shipping', 'Delivery tracking'],
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security & Compliance',
      description:
        'Bank-level security with role-based access controls and compliance tools for regulated industries.',
      benefits: ['SOC 2 compliant', 'Role-based access', 'Audit trails'],
    },
    {
      icon: 'Zap',
      title: 'Workflow Automation',
      description:
        'Automate repetitive tasks, reduce manual errors, and accelerate warehouse operations with intelligent workflows.',
      benefits: ['Process automation', 'Error reduction', 'Time savings'],
    },
    {
      icon: 'Users',
      title: 'Team Collaboration Tools',
      description:
        'Built-in communication tools and task management to keep your warehouse team coordinated and productive.',
      benefits: ['Team messaging', 'Task assignment', 'Performance tracking'],
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const getIcon = (iconName: string) => {
    const iconMap = {
      Package,
      BarChart3,
      Truck,
      Shield,
      Zap,
      Users,
    };
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Package;
    return <IconComponent className="h-8 w-8" />;
  };

  return (
    <section id="features" className="bg-background text-foreground py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-20">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="bg-card text-card-foreground border-border hover:shadow-lg transition-all duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon */}
                <div className="bg-primary text-primary-foreground p-3 rounded-lg w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  {getIcon(feature.icon)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>

                {/* Benefits */}
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, benefitIdx) => (
                    <li key={benefitIdx} className="flex items-center gap-3">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">
                        <span data-editable={`features[${idx}].benefits[${benefitIdx}]`}>
                          {benefit}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-muted text-muted-foreground rounded-2xl p-8 lg:p-12 border border-border">
          <h3 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
            <span data-editable="ctaTitle">{config.ctaTitle}</span>
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            <span data-editable="ctaDescription">{config.ctaDescription}</span>
          </p>
          <Button
            size="lg"
            onClick={handleCtaClick}
            className="bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300"
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
          >
            <span data-editable="ctaText">{config.ctaText}</span>
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}

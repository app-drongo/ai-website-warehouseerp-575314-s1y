'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Warehouse, Mail, Phone, MapPin, Github, Twitter, Linkedin } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'WarehousePro',
  brandDescription:
    'Advanced ERP solutions for modern warehouse management. Streamline operations, optimize inventory, and boost productivity.',
  companyLinks: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
  ],
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],
  socialLinks: [
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
  ],
  contactEmail: 'hello@warehousepro.com',
  contactPhone: '+1 (555) 123-4567',
  contactAddress: '123 Business Ave, Tech City, TC 12345',
  copyrightText: '© 2024 WarehousePro. All rights reserved.',
  ctaTitle: 'Ready to Transform Your Warehouse?',
  ctaDescription: 'Join thousands of businesses optimizing their operations with our ERP solution.',
  ctaText: 'Start Free Trial',
  ctaHref: '/signup',
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'twitter':
        return <Twitter className="h-5 w-5" />;
      case 'linkedin':
        return <Linkedin className="h-5 w-5" />;
      case 'github':
        return <Github className="h-5 w-5" />;
      default:
        return <Twitter className="h-5 w-5" />;
    }
  };

  return (
    <footer id="footer" className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Section */}
        <div className="bg-primary text-primary-foreground rounded-lg p-8 mb-16 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            <span data-editable="ctaTitle">{config.ctaTitle}</span>
          </h2>
          <p className="text-lg mb-6 opacity-90">
            <span data-editable="ctaDescription">{config.ctaDescription}</span>
          </p>
          <Button
            size="lg"
            onClick={() => navigate(config.ctaHref)}
            data-editable-href="ctaHref"
            data-href={config.ctaHref}
            className="bg-background text-foreground hover:bg-background/90"
          >
            <span data-editable="ctaText">{config.ctaText}</span>
          </Button>
        </div>

        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Warehouse className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground" data-editable="brandName">
                {config.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6 max-w-md">
              <span data-editable="brandDescription">{config.brandDescription}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-4 w-4 text-primary" />
                <span data-editable="contactEmail">{config.contactEmail}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-4 w-4 text-primary" />
                <span data-editable="contactPhone">{config.contactPhone}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span data-editable="contactAddress">{config.contactAddress}</span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => navigate(link.href)}
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div>
            <h3 className="font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-3 mb-6">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => navigate(link.href)}
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {config.socialLinks.map((social, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate(social.href)}
                    data-editable-href={`socialLinks[${idx}].href`}
                    data-href={social.href}
                    className="p-2 rounded-lg bg-background hover:bg-accent transition-colors"
                    aria-label={social.label}
                  >
                    {getSocialIcon(social.icon)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-6" />

        {/* Copyright */}
        <div className="text-center text-sm pb-8">
          <span data-editable="copyrightText">{config.copyrightText}</span>
        </div>
      </div>
    </footer>
  );
}

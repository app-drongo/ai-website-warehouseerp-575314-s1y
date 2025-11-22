'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const DEFAULT_CONTACT = {
  title: 'Get in Touch',
  subtitle:
    'Ready to transform your warehouse operations? Contact our team for a personalized demo and consultation.',
  formTitle: 'Send us a Message',
  formDescription: "Fill out the form below and we'll get back to you within 24 hours.",
  contactInfo: [
    {
      icon: 'Mail',
      label: 'Email',
      value: 'sales@warehousepro.com',
      description: 'Send us an email anytime',
    },
    {
      icon: 'Phone',
      label: 'Phone',
      value: '+1 (555) 123-4567',
      description: 'Mon-Fri from 8am to 6pm',
    },
    {
      icon: 'MapPin',
      label: 'Office',
      value: '123 Business Ave, Suite 100',
      description: 'San Francisco, CA 94105',
    },
  ],
  businessHours: [
    { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM PST' },
    { day: 'Saturday', hours: '9:00 AM - 2:00 PM PST' },
    { day: 'Sunday', hours: 'Closed' },
  ],
  successMessage:
    "Thank you! Your message has been sent successfully. We'll get back to you within 24 hours.",
  submitText: 'Send Message',
  nameLabel: 'Full Name',
  emailLabel: 'Email Address',
  companyLabel: 'Company Name',
  messageLabel: 'Message',
  namePlaceholder: 'Enter your full name',
  emailPlaceholder: 'Enter your email address',
  companyPlaceholder: 'Enter your company name',
  messagePlaceholder: 'Tell us about your warehouse management needs...',
} as const;

type ContactProps = Partial<typeof DEFAULT_CONTACT>;

export default function Contact(props: ContactProps) {
  const config = { ...DEFAULT_CONTACT, ...props };
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsSubmitted(true);
    setIsSubmitting(false);
    setFormData({ name: '', email: '', company: '', message: '' });
  };

  const getIcon = (iconName: string) => {
    const icons = {
      Mail: Mail,
      Phone: Phone,
      MapPin: MapPin,
      Clock: Clock,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Mail;
    return <IconComponent className="h-5 w-5" />;
  };

  return (
    <section id="contact" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* Contact Form */}
          <Card className="bg-card text-card-foreground">
            <CardHeader>
              <CardTitle className="text-2xl">
                <span data-editable="formTitle">{config.formTitle}</span>
              </CardTitle>
              <p className="text-muted-foreground">
                <span data-editable="formDescription">{config.formDescription}</span>
              </p>
            </CardHeader>
            <CardContent>
              {isSubmitted ? (
                <div className="text-center py-8">
                  <CheckCircle className="h-16 w-16 text-primary mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">
                    <span data-editable="successMessage">{config.successMessage}</span>
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  data-form-id="692179e7c20ba62f6da874c4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">
                        <span data-editable="nameLabel">{config.nameLabel}</span>
                      </Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder={config.namePlaceholder}
                        data-editable="namePlaceholder"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        <span data-editable="emailLabel">{config.emailLabel}</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder={config.emailPlaceholder}
                        data-editable="emailPlaceholder"
                        required
                        className="bg-background border-border"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company">
                      <span data-editable="companyLabel">{config.companyLabel}</span>
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder={config.companyPlaceholder}
                      data-editable="companyPlaceholder"
                      className="bg-background border-border"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">
                      <span data-editable="messageLabel">{config.messageLabel}</span>
                    </Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={config.messagePlaceholder}
                      data-editable="messagePlaceholder"
                      rows={5}
                      required
                      className="bg-background border-border resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center gap-2">
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Sending...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Send className="h-4 w-4" />
                        <span data-editable="submitText">{config.submitText}</span>
                      </div>
                    )}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              {config.contactInfo.map((info, idx) => (
                <Card key={idx} className="bg-card text-card-foreground">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary text-primary-foreground p-3 rounded-lg">
                        {getIcon(info.icon)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">
                          <span data-editable={`contactInfo[${idx}].label`}>{info.label}</span>
                        </h3>
                        <p className="text-foreground font-medium mb-1">
                          <span data-editable={`contactInfo[${idx}].value`}>{info.value}</span>
                        </p>
                        <p className="text-muted-foreground text-sm">
                          <span data-editable={`contactInfo[${idx}].description`}>
                            {info.description}
                          </span>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="bg-card text-card-foreground">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {config.businessHours.map((schedule, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center py-2 border-b border-border last:border-0"
                  >
                    <span className="font-medium">
                      <span data-editable={`businessHours[${idx}].day`}>{schedule.day}</span>
                    </span>
                    <span className="text-muted-foreground">
                      <span data-editable={`businessHours[${idx}].hours`}>{schedule.hours}</span>
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail } from 'lucide-react';
import { contactData } from '../../data/portfolioData';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';

const CHANNEL_ICONS = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
};

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatusMessage({
        type: 'error',
        text: 'Please fill in all required fields marked with *.',
      });
      return;
    }

    setStatusMessage({
      type: 'info',
      text: 'Thank you for your message! Backend message submission will be connected in the next development phase. You can also reach out directly via email.',
    });
    setFormData(INITIAL_FORM);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-divider py-14 sm:py-16 lg:py-20"
    >
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Column 1: Contact Intro */}
          <div className="lg:col-span-3">
            <SectionHeader
              number={contactData.number}
              eyebrow={contactData.eyebrow}
              heading={contactData.heading}
              description={contactData.description}
            />
          </div>

          {/* Column 2: Direct Channels */}
          <div className="lg:col-span-3 lg:pt-2">
            <ul className="space-y-5">
              {contactData.channels.map((channel) => {
                const IconComponent = CHANNEL_ICONS[channel.icon] || Mail;
                return (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      target={channel.external ? '_blank' : undefined}
                      rel={channel.external ? 'noopener noreferrer' : undefined}
                      className="group flex items-start gap-3.5 rounded-lg p-1 -m-1 transition-colors"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-primary transition-colors group-hover:border-border-strong">
                        <IconComponent className="h-4 w-4" strokeWidth={1.9} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-primary">
                          {channel.label}
                        </span>
                        <span className="mt-0.5 block truncate text-xs sm:text-[13px] text-secondary group-hover:text-primary transition-colors">
                          {channel.value}
                        </span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Contact Form UI */}
          <div className="lg:col-span-6">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-primary"
                  >
                    Your Name <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    autoComplete="name"
                    className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-primary"
                  >
                    Your Email <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    autoComplete="email"
                    className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-primary"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="What is this about?"
                  className="w-full rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 transition-colors focus:border-accent focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-primary"
                  >
                    Message <span className="text-red-600 dark:text-red-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    className="w-full resize-y rounded-lg border border-border bg-surface px-3.5 py-2.5 text-sm text-primary placeholder:text-secondary/70 transition-colors focus:border-accent focus:outline-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  className="shrink-0 sm:mb-0.5"
                >
                  <span>Send Message</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Button>
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${
                    statusMessage.type === 'error'
                      ? 'border-red-400/50 bg-red-500/10 text-red-700 dark:text-red-300'
                      : 'border-accent/40 bg-accent-subtle text-primary'
                  }`}
                >
                  {statusMessage.type !== 'error' && (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

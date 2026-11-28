import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
    className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
  >
    <polyline points="6 9 12 15 18 9"/>
  </svg>
);

export const FAQ: React.FC = () => {
  const { t } = useI18n();
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSent, setContactSent] = useState(false);

  return (
    <div className="bg-canvas pt-24">
      {/* Hero */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <SectionTitle subtitle={t.faq.subtitle}>{t.faq.title}</SectionTitle>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-pad">
        <div className="container-max max-w-3xl mx-auto">
          <div className="space-y-3">
            {t.faq.questions.map((item, i) => (
              <Card key={i} className="overflow-hidden">
                <button
                  className="w-full flex items-center justify-between p-6 text-left gap-4"
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                >
                  <span className={`font-barlow font-bold uppercase text-headline-sm transition-colors ${
                    openIdx === i ? 'text-accent' : 'text-text-primary'
                  }`}>
                    {item.q}
                  </span>
                  <span className={`shrink-0 transition-colors ${openIdx === i ? 'text-accent' : 'text-text-muted'}`}>
                    <ChevronIcon open={openIdx === i} />
                  </span>
                </button>
                {openIdx === i && (
                  <div className="px-6 pb-6 border-t border-border-subtle pt-4">
                    <p className="text-text-muted text-body-default font-inter leading-relaxed">{item.a}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact section */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max max-w-3xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <SectionTitle className="mb-6">{t.faq.contactTitle}</SectionTitle>
              <p className="text-text-muted text-body-lg font-inter mb-8">{t.faq.contactSubtitle}</p>
              <div className="space-y-4">
                {[
                  { icon: '📍', label: 'Address', value: '2711 NW 17th Ave, Miami, FL 33142' },
                  { icon: '📞', label: 'Phone', value: '+1 786-291-2118', href: 'tel:+17862912118' },
                  { icon: '🕐', label: 'Hours', value: '[OPEN TIME] – 10:30 PM daily' },
                ].map(item => (
                  <div key={item.label} className="flex gap-4">
                    <span className="text-xl">{item.icon}</span>
                    <div>
                      <p className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest text-xs">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-text-primary font-inter text-body-default hover:text-accent transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-text-primary font-inter text-body-default">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Card className="p-6">
              {contactSent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 rounded-full bg-emerald/20 border-2 border-emerald flex items-center justify-center mx-auto mb-4">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                  </div>
                  <h4 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-2">Message Sent!</h4>
                  <p className="text-text-muted text-body-sm font-inter">We'll get back to you within 24 hours.</p>
                  <Button variant="ghost" size="sm" className="mt-4" onClick={() => { setContactSent(false); setContactForm({ name: '', email: '', message: '' }); }}>
                    Send Another
                  </Button>
                </div>
              ) : (
                <form onSubmit={e => { e.preventDefault(); setContactSent(true); }} className="space-y-4">
                  <h4 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-4">
                    {t.faq.contactCta}
                  </h4>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    className="input-base"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    className="input-base"
                    required
                  />
                  <textarea
                    placeholder="Your question or message..."
                    rows={4}
                    value={contactForm.message}
                    onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    className="input-base resize-none"
                    required
                  />
                  <Button type="submit" variant="pill" size="md" className="w-full">
                    Send Message
                  </Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';



const SuccessIcon = () => (
  <div className="w-16 h-16 rounded-full bg-emerald/20 border-2 border-emerald flex items-center justify-center mx-auto mb-4">
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  </div>
);

export const Visit: React.FC = () => {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', phone: '', day: '' });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSuccess(true);
  };

  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });

  return (
    <div className="bg-canvas pt-24">
      {/* Hero */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionTitle subtitle={t.visit.subtitle}>{t.visit.title}</SectionTitle>

              {/* Status */}
              <div className="mt-6 mb-8">
                <Badge variant="green" dot className="mb-4">
                  {t.visit.statusOpen} · {t.visit.closesAt}
                </Badge>
              </div>

              {/* Address & Phone */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest">Address</p>
                    <p className="text-text-muted text-body-default font-inter mt-1 whitespace-pre-line">{t.visit.address}</p>
                    <a
                      href="https://maps.google.com/?q=2711+NW+17th+Ave+Miami+FL+33142"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent text-body-sm font-inter hover:underline mt-1 inline-block"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.38 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest">Phone</p>
                    <a href="tel:+17862912118" className="text-text-muted font-inter text-body-default hover:text-accent transition-colors">
                      {t.visit.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <Card className="p-6">
                <h3 className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest mb-4">
                  {t.visit.hoursTitle}
                </h3>
                <div className="space-y-2">
                  {t.visit.hours.map(row => (
                    <div
                      key={row.day}
                      className={`flex items-center justify-between py-2 border-b border-border-subtle last:border-0 ${
                        row.day === today ? 'text-text-primary' : 'text-text-muted'
                      }`}
                    >
                      <span className={`font-inter text-body-default ${row.day === today ? 'font-semibold text-accent' : ''}`}>
                        {row.day}
                        {row.day === today && <span className="ml-2 text-accent text-body-sm">(Today)</span>}
                      </span>
                      <span className="font-inter text-body-sm">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Map placeholder + Form */}
            <div className="space-y-8">
              {/* Map */}
              <div className="aspect-video bg-surface-low rounded-xl border border-border-subtle flex items-center justify-center">
                <div className="text-center">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="1.5" className="mx-auto mb-3">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  <p className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest text-sm">
                    2711 NW 17th Ave, Miami, FL 33142
                  </p>
                </div>
              </div>

              {/* Free Trial Form */}
              <Card className="p-8">
                {success ? (
                  <div className="text-center py-8">
                    <SuccessIcon />
                    <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-2">
                      {t.visit.form.success}
                    </h3>
                    <p className="text-text-muted text-body-default font-inter">{t.visit.form.successMsg}</p>
                    <Button variant="pill" size="md" className="mt-6" onClick={() => { setSuccess(false); setForm({ name: '', email: '', phone: '', day: '' }); }}>
                      Book Another
                    </Button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-2">
                      {t.visit.trialTitle}
                    </h3>
                    <p className="text-text-muted text-body-sm font-inter mb-6">{t.visit.trialSubtitle}</p>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      {[
                        { key: 'name', label: t.visit.form.name, type: 'text' },
                        { key: 'email', label: t.visit.form.email, type: 'email' },
                        { key: 'phone', label: t.visit.form.phone, type: 'tel' },
                      ].map(field => (
                        <div key={field.key}>
                          <input
                            type={field.type}
                            placeholder={field.label}
                            value={form[field.key as keyof typeof form]}
                            onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                            className={`input-base ${errors[field.key] ? 'border-error' : ''}`}
                          />
                          {errors[field.key] && (
                            <p className="text-error text-body-sm font-inter mt-1">{errors[field.key]}</p>
                          )}
                        </div>
                      ))}
                      <select
                        value={form.day}
                        onChange={e => setForm({ ...form, day: e.target.value })}
                        className="input-base"
                      >
                        <option value="">{t.visit.form.preferredDay}</option>
                        {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(d => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                      <Button type="submit" variant="pill" size="lg" className="w-full">
                        {t.visit.form.submit}
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

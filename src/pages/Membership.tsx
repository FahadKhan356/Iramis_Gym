import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { dur, ease, prefersReducedMotion } from '../motion/tokens';
import { MembershipBadge } from '../three/MembershipBadge';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const SuccessIcon = () => {
  const ringRef = useRef<HTMLDivElement>(null);
  const checkRef = useRef<SVGPolylineElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (ringRef.current) {
      gsap.fromTo(
        ringRef.current,
        { scale: 0.5, opacity: 0.9 },
        { scale: 1.6, opacity: 0, duration: 0.7, ease: ease.out }
      );
    }
    if (checkRef.current) {
      const len = checkRef.current.getTotalLength();
      gsap.fromTo(
        checkRef.current,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.5, delay: 0.1, ease: ease.out }
      );
    }
  }, []);

  return (
    <div className="relative w-16 h-16 mx-auto mb-4 flex items-center justify-center">
      <div ref={ringRef} className="absolute inset-0 rounded-full border-2 border-accent pointer-events-none" />
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="22" stroke="#10B981" strokeWidth="2" />
        <polyline ref={checkRef} points="14,24 21,31 34,17" stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
};

interface ModalProps {
  plan: { name: string };
  onClose: () => void;
}

const JoinModal: React.FC<ModalProps> = ({ plan, onClose }) => {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const modalBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = modalBoxRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: dur.fast });
    } else {
      gsap.fromTo(
        el,
        { opacity: 0, scale: 0.92, filter: 'blur(6px)' },
        { opacity: 1, scale: 1, filter: 'blur(0px)', duration: dur.base, ease: ease.out }
      );
    }
  }, []);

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
    if (validate()) {
      setSuccess(true);
    } else if (modalBoxRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        modalBoxRef.current,
        { x: -8 },
        { x: 0, duration: 0.35, ease: 'elastic.out(1, 0.3)' }
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-canvas/80 backdrop-blur-sm" />
      <div
        ref={modalBoxRef}
        className="relative bg-surface-low border border-border-subtle rounded-xl p-8 w-full max-w-md shadow-[0_16px_40px_-8px_rgba(0,0,0,0.7)]"
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-text-primary transition-colors"
          aria-label="Close"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        {success ? (
          <div className="text-center py-8">
            <SuccessIcon />
            <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-2">
              {t.membership.modal.success}
            </h3>
            <p className="text-text-muted text-body-default font-inter">{t.membership.modal.successMsg}</p>
            <Button variant="pill" size="md" className="mt-6" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-1">
                {t.membership.modal.title}
              </h3>
              <p className="text-accent font-barlow font-bold uppercase text-label-caps tracking-widest">
                {plan.name}
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { key: 'name', label: t.membership.modal.namePlaceholder, type: 'text' },
                { key: 'email', label: t.membership.modal.emailPlaceholder, type: 'email' },
                { key: 'phone', label: t.membership.modal.phonePlaceholder, type: 'tel' },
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
              <Button type="submit" variant="pill" size="md" className="w-full mt-2">
                {t.membership.modal.submit}
              </Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export const Membership: React.FC = () => {
  const { t } = useI18n();
  const [modalPlan, setModalPlan] = useState<{ name: string } | null>(null);

  const plans = [
    {
      key: 'basic',
      name: t.membership.plans.basic.name,
      price: t.membership.plans.basic.price,
      features: t.membership.plans.basic.features,
      featured: false,
    },
    {
      key: 'barbell',
      name: t.membership.plans.barbell.name,
      price: t.membership.plans.barbell.price,
      features: t.membership.plans.barbell.features,
      featured: true,
    },
    {
      key: 'elite',
      name: t.membership.plans.elite.name,
      price: t.membership.plans.elite.price,
      features: t.membership.plans.elite.features,
      featured: false,
    },
  ];

  return (
    <div className="bg-canvas pt-24">
      {modalPlan && <JoinModal plan={modalPlan} onClose={() => setModalPlan(null)} />}

      {/* Hero */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max text-center">
          <SectionTitle align="center" subtitle={t.membership.subtitle}>
            {t.membership.title}
          </SectionTitle>
          <p className="text-text-muted text-body-lg font-inter max-w-xl mx-auto mt-4">
            Transparent pricing. No hidden fees. Cancel anytime.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="section-pad">
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-8 perspective-1000">
            {plans.map((plan) => (
              <div
                key={plan.key}
                className={`relative flex flex-col transform-style-3d ${plan.featured ? 'md:-mt-6 md:mb-6' : ''}`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2" style={{ transform: 'translateX(-50%) translateZ(24px)' }}>
                    <Badge variant="orange">{t.membership.mostPopular}</Badge>
                  </div>
                )}
                <Card accent={plan.featured} hover className="p-8 flex flex-col flex-1 relative">
                  {plan.featured && (
                    <div className="absolute top-4 right-4" style={{ transform: 'translateZ(20px)' }}>
                      <MembershipBadge />
                    </div>
                  )}
                  <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-2" style={{ transform: 'translateZ(12px)' }}>
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-border-subtle">
                    <span className="font-barlow font-bold text-metric-numeral text-accent leading-none">
                      {plan.price}
                    </span>
                    <span className="text-text-muted font-inter text-body-default">{t.membership.perMonth}</span>
                  </div>

                  <p className="font-barlow font-bold uppercase text-label-caps text-text-muted tracking-widest mb-4">
                    {t.membership.includes}
                  </p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-3 text-text-muted text-body-default font-inter">
                        <span className="mt-0.5 shrink-0"><CheckIcon /></span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={plan.featured ? 'pill' : 'secondary'}
                    size="lg"
                    className="w-full"
                    onClick={() => setModalPlan({ name: plan.name })}
                  >
                    {t.membership.joinCta}
                  </Button>
                </Card>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <p className="text-center text-text-muted text-body-sm font-inter mt-10">
            All prices shown as <span className="text-accent">[PRICE]</span> placeholders. Contact us at{' '}
            <a href="tel:+17862912118" className="text-accent hover:underline">+1 786-291-2118</a> for current rates.
          </p>
        </div>
      </section>

      {/* FAQ teaser */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max text-center">
          <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-4">
            QUESTIONS ABOUT MEMBERSHIP?
          </h3>
          <p className="text-text-muted font-inter text-body-lg max-w-lg mx-auto mb-8">
            Our team is happy to walk you through the best plan for your goals.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="tel:+17862912118">
              <Button variant="pill" size="lg">+1 786-291-2118</Button>
            </a>
            <a href="/faq">
              <Button variant="secondary" size="lg">View FAQ</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

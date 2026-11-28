import React, { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { useStagger } from '../motion/useStagger';
import { ease, prefersReducedMotion } from '../motion/tokens';
import { gymImages } from '../data/gymImages';

gsap.registerPlugin(ScrollTrigger);

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const Training: React.FC = () => {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '', message: '' });
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const benefitsRef = useStagger<HTMLDivElement>({ stagger: 0.1 });
  const howSectionRef = useRef<HTMLElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = howSectionRef.current;
    const bar = progressBarRef.current;
    if (!section || !bar || prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      const steps = gsap.utils.toArray<HTMLElement>('.how-step');
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
      gsap.set(steps, { opacity: 0.35, y: 16 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 15%',
          end: '+=450',
          pin: true,
          scrub: 0.6,
        },
      });
      tl.to(bar, { scaleX: 1, ease: 'none', duration: 1 }, 0);
      steps.forEach((step, idx) => {
        tl.to(step, { opacity: 1, y: 0, duration: 0.25, ease: ease.out }, idx * 0.3);
      });
    });

    return () => {
      mm.revert();
    };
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
    } else if (formCardRef.current && !prefersReducedMotion()) {
      gsap.fromTo(
        formCardRef.current,
        { x: -8 },
        { x: 0, duration: 0.35, ease: 'elastic.out(1, 0.3)' }
      );
    }
  };

  return (
    <div className="bg-canvas pt-24">
      {/* Hero */}
      <section className="relative section-pad bg-surface-lowest overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-transparent" />
        <div className="container-max relative z-10">
          <div className="max-w-2xl">
            <Badge variant="orange" className="mb-6">PERSONAL TRAINING</Badge>
            <h1 className="font-barlow font-bold uppercase text-display-hero text-text-primary leading-[0.95] mb-6">
              {t.training.hero}
            </h1>
            <p className="text-text-muted text-body-lg font-inter mb-10">{t.training.heroSub}</p>
            <div className="flex flex-wrap gap-4">
              <a href="#request">
                <Button variant="pill" size="lg">{t.training.requestTitle}</Button>
              </a>
              <a href="/classes">
                <Button variant="secondary" size="lg">View All Classes</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-pad">
        <div className="container-max">
          <div ref={benefitsRef} className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🎯', title: 'Goal-Focused', desc: 'Every program is built around your specific goals — weight loss, muscle gain, endurance, or sport performance.' },
              { icon: '📋', title: 'Custom Program', desc: 'No cookie-cutter workouts. Your trainer writes a plan exclusively for your body and schedule.' },
              { icon: '📈', title: 'Measurable Progress', desc: 'Regular check-ins, tracking, and program adjustments ensure you keep moving forward.' },
            ].map(b => (
              <Card key={b.title} hover className="p-6">
                <div className="text-3xl mb-4">{b.icon}</div>
                <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-2">{b.title}</h3>
                <p className="text-text-muted text-body-default font-inter">{b.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works — 3-step pinned horizontal progress */}
      <section ref={howSectionRef} className="section-pad bg-surface-lowest" id="how-it-works">
        <div className="container-max">
          <SectionTitle subtitle="Simple and Effective" className="mb-8">
            {t.training.howItWorks}
          </SectionTitle>
          <div className="hidden md:block w-full h-1 bg-border-subtle rounded-full overflow-hidden mb-10">
            <div ref={progressBarRef} className="h-full bg-accent origin-left" />
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {t.training.steps.map((step, i) => (
              <div key={step.num} className="how-step relative">
                {i < t.training.steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-8 h-px bg-border-subtle -translate-y-1/2 z-10" />
                )}
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-barlow font-bold text-metric-numeral text-accent/40 leading-none">{step.num}</span>
                  <div className="h-px flex-1 bg-border-subtle" />
                </div>
                <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-3">{step.title}</h3>
                <p className="text-text-muted text-body-default font-inter">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainer profile */}
      <section className="section-pad">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[3/4] max-w-sm bg-surface-low rounded-xl border border-border-subtle overflow-hidden relative shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75)]">
                <img
                  src={gymImages.trainer}
                  alt={t.training.trainerName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5">
                  <p className="font-barlow font-bold uppercase text-label-caps text-text-primary tracking-widest">{t.training.trainerName}</p>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-accent rounded-lg p-4">
                <p className="font-barlow font-bold uppercase text-label-caps text-canvas tracking-widest text-xs">
                  {t.training.trainerTitle}
                </p>
              </div>
            </div>
            <div>
              <Badge variant="orange" className="mb-6">YOUR TRAINER</Badge>
              <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-4">
                {t.training.trainerName}
              </h2>
              <p className="font-barlow font-bold uppercase text-label-caps text-accent tracking-widest mb-6">
                {t.training.trainerTitle}
              </p>
              <p className="text-text-muted text-body-lg font-inter mb-6">
                Expert guidance tailored to your goals. Whether you're just starting out or pushing past a plateau, a certified trainer at Iramis Gym will design a program that works.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'Certified Personal Trainer',
                  'Specializes in strength & conditioning',
                  'Bilingual coaching (EN/ES)',
                  'Body composition tracking',
                ].map(item => (
                  <li key={item} className="flex items-center gap-3 text-text-muted text-body-default font-inter">
                    <CheckIcon />{item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Request Form */}
      <section className="section-pad bg-surface-lowest" id="request">
        <div ref={formCardRef} className="container-max max-w-2xl mx-auto">
          <Card className="p-8 md:p-12">
            {success ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 rounded-full bg-emerald/20 border-2 border-emerald flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 className="font-barlow font-bold uppercase text-headline-md text-text-primary mb-2">
                  {t.training.form.success}
                </h3>
                <p className="text-text-muted text-body-default font-inter">{t.training.form.successMsg}</p>
                <Button variant="pill" size="md" className="mt-6" onClick={() => { setSuccess(false); setForm({ name: '', email: '', phone: '', goal: '', message: '' }); }}>
                  Submit Another
                </Button>
              </div>
            ) : (
              <>
                <SectionTitle className="mb-8">{t.training.requestTitle}</SectionTitle>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        placeholder={t.training.form.name}
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                        className={`input-base ${errors.name ? 'border-error' : ''}`}
                      />
                      {errors.name && <p className="text-error text-body-sm font-inter mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder={t.training.form.email}
                        value={form.email}
                        onChange={e => setForm({ ...form, email: e.target.value })}
                        className={`input-base ${errors.email ? 'border-error' : ''}`}
                      />
                      {errors.email && <p className="text-error text-body-sm font-inter mt-1">{errors.email}</p>}
                    </div>
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder={t.training.form.phone}
                      value={form.phone}
                      onChange={e => setForm({ ...form, phone: e.target.value })}
                      className={`input-base ${errors.phone ? 'border-error' : ''}`}
                    />
                    {errors.phone && <p className="text-error text-body-sm font-inter mt-1">{errors.phone}</p>}
                  </div>
                  <select
                    value={form.goal}
                    onChange={e => setForm({ ...form, goal: e.target.value })}
                    className="input-base"
                  >
                    <option value="">{t.training.form.goal}</option>
                    {t.training.form.goalOptions.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <textarea
                    placeholder={t.training.form.message}
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    className="input-base resize-none"
                  />
                  <Button type="submit" variant="pill" size="lg" className="w-full">
                    {t.training.form.submit}
                  </Button>
                </form>
              </>
            )}
          </Card>
        </div>
      </section>
    </div>
  );
};

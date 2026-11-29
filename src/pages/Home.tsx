import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useI18n } from '../i18n/I18nContext';
import { Badge } from '../components/Badge';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useStagger } from '../motion/useStagger';
import { useCountUp } from '../motion/useCountUp';
import { useParallax } from '../motion/useParallax';
import { ease, dur, prefersReducedMotion } from '../motion/tokens';
import { gymImages } from '../data/gymImages';

gsap.registerPlugin(useGSAP);

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF5A1F" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

const CheckIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const Home: React.FC = () => {
  const { t } = useI18n();
  const [reservedBootCamp, setReservedBootCamp] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const classesGridRef = useStagger<HTMLDivElement>({ stagger: 0.1 });
  const plansGridRef = useStagger<HTMLDivElement>({ stagger: 0.1 });
  const reviewsGridRef = useStagger<HTMLDivElement>({ stagger: 0.1 });
  const ratingCountRef = useCountUp<HTMLDivElement>({ end: 4.9, decimals: 1 });
  const reviewsCountRef = useCountUp<HTMLDivElement>({ end: 169, decimals: 0, suffix: '+' });
  const heroBgRef = useParallax<HTMLImageElement>({ speed: 0.35 });
  const aboutImgRef = useParallax<HTMLImageElement>({ speed: 0.25 });

  useGSAP(() => {
    const reduced = prefersReducedMotion();
    const lines = gsap.utils.toArray<HTMLElement>('.hero-line');
    const staggers = gsap.utils.toArray<HTMLElement>('.hero-stagger');

    if (reduced) {
      gsap.fromTo([...lines, ...staggers], { opacity: 0 }, { opacity: 1, duration: dur.fast });
      return;
    }

    const tl = gsap.timeline({ defaults: { ease: ease.out } });
    tl.fromTo(
      lines,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: dur.slow, stagger: 0.12 }
    ).fromTo(
      staggers,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: dur.base, stagger: 0.08 },
      '-=0.45'
    );
  }, { scope: heroRef });

  return (
    <div className="bg-canvas">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background gym photography with scroll parallax */}
        <div className="absolute inset-0 bg-canvas overflow-hidden">
          <img
            ref={heroBgRef}
            src={gymImages.heroBg}
            alt="Iramis Gym training floor"
            className="w-full h-[120%] -top-[10%] object-cover object-center opacity-35 scale-105 will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-canvas via-canvas/85 to-canvas/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-canvas/60" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-transparent pointer-events-none" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#FF5A1F 1px, transparent 1px), linear-gradient(90deg, #FF5A1F 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        <div ref={heroRef} className="container-max relative z-10 pt-28 pb-20">
          <div className="max-w-3xl">
            {/* Status badges */}
            <div className="hero-stagger flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="green" dot>
                {t.hero.statusOpen} · {t.hero.closesAt}
              </Badge>
              <div className="flex items-center gap-2 bg-surface-low border border-border-subtle rounded-full px-3 py-1">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
                </div>
                <span className="text-text-primary font-inter font-semibold text-body-sm">4.9</span>
                <span className="text-text-muted text-body-sm font-inter">(169 {t.hero.reviews})</span>
              </div>
            </div>

            {/* Tagline */}
            <p className="hero-stagger font-barlow font-bold uppercase text-label-caps text-accent tracking-[0.2em] mb-4">
              {t.hero.tagline}
            </p>

            {/* Headline */}
            <h1 className="font-barlow font-bold uppercase text-display-hero text-text-primary leading-[0.95] tracking-tight mb-6">
              {t.hero.headline.split('\n').map((line, i) => (
                <span key={i} className="hero-line block">
                  {i === 1 ? <span className="text-gradient-orange">{line}</span> : line}
                </span>
              ))}
            </h1>

            {/* Subline */}
            <p className="hero-stagger text-text-muted text-body-lg font-inter max-w-xl mb-10">
              {t.hero.subline}
            </p>

            {/* CTAs */}
            <div className="hero-stagger flex flex-wrap gap-4">
              <Link to="/membership">
                <Button variant="pill" size="lg">{t.hero.cta1}</Button>
              </Link>
              <Link to="/visit">
                <Button variant="secondary" size="lg">{t.hero.freeTrial}</Button>
              </Link>
              <Link to="/classes">
                <Button variant="ghost" size="lg">{t.hero.cta2}</Button>
              </Link>
            </div>

            {/* Stats row */}
            <div className="hero-stagger flex flex-wrap gap-8 mt-12 pt-10 border-t border-border-subtle">
              <div>
                <div ref={ratingCountRef} className="font-barlow font-bold text-metric-numeral text-accent leading-none">4.9</div>
                <div className="text-text-muted text-body-sm font-inter mt-1 uppercase tracking-widest">{t.hero.googleRating}</div>
              </div>
              <div>
                <div ref={reviewsCountRef} className="font-barlow font-bold text-metric-numeral text-accent leading-none">169+</div>
                <div className="text-text-muted text-body-sm font-inter mt-1 uppercase tracking-widest">{t.hero.reviews}</div>
              </div>
              <div>
                <div className="font-barlow font-bold text-metric-numeral text-accent leading-none">8AM</div>
                <div className="text-text-muted text-body-sm font-inter mt-1 uppercase tracking-widest">Saturday Boot Camp</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-canvas to-transparent" />
      </section>

      {/* ABOUT / STORY */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle subtitle={t.about.subtitle}>
                {t.about.title}
              </SectionTitle>
              <p className="text-text-muted text-body-lg font-inter mt-6 mb-4">{t.about.body1}</p>
              <p className="text-text-muted text-body-default font-inter mb-8">{t.about.body2}</p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-body-sm font-inter text-text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                  </svg>
                  {t.about.address}
                </div>
                <div className="flex items-center gap-2 text-body-sm font-inter text-text-muted">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.71 3.38 2 2 0 0 1 3.68 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.1a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  {t.about.phone}
                </div>
              </div>
            </div>
            {/* Visual gym floor photo with premium overlay & parallax */}
            <div className="relative group">
              <div className="aspect-[4/3] rounded-2xl border border-accent/40 overflow-hidden relative shadow-[0_24px_60px_-15px_rgba(255,90,31,0.22),0_12px_28px_rgba(0,0,0,0.85)] bg-surface-low">
                {/* Real Iramis Gym Photo */}
                <img
                  ref={aboutImgRef}
                  src={gymImages.realIramisGym}
                  alt="Iramis Gym Miami real training floor"
                  className="w-full h-[125%] -top-[12%] object-cover contrast-[1.08] brightness-[0.85] saturate-[1.12] transition-transform duration-700 group-hover:scale-105 will-change-transform"
                />

                {/* Multi-layer premium overlay & atmospheric gradients */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 45%, transparent 30%, rgba(15,16,18,0.55) 75%, rgba(15,16,18,0.95) 100%)',
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-r from-canvas/40 via-transparent to-accent/10 pointer-events-none" />

                {/* Top badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-barlow font-bold uppercase tracking-wider bg-canvas/85 backdrop-blur-md border border-accent/40 text-accent shadow-lg">
                    <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                    REAL MIAMI FACILITY
                  </span>
                  <Badge variant="muted" className="bg-canvas/85 backdrop-blur-md border-border-subtle text-text-primary text-xs">
                    2711 NW 17TH AVE
                  </Badge>
                </div>

                {/* Bottom caption overlay */}
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between pointer-events-none">
                  <div>
                    <span className="text-[11px] font-barlow uppercase tracking-[0.25em] text-accent block font-bold mb-0.5">
                      {t.about.since}
                    </span>
                    <p className="text-text-primary text-lg font-barlow font-bold uppercase tracking-wider leading-none drop-shadow">
                      Iramis Gym Miami
                    </p>
                    <p className="text-text-muted text-xs font-inter mt-1 drop-shadow">
                      Authentic iron warehouse · No shortcuts, pure results
                    </p>
                  </div>
                  <div className="hidden sm:flex flex-col items-end">
                    <div className="flex items-center gap-1 text-accent font-barlow font-bold text-sm">
                      ★★★★★
                    </div>
                    <span className="text-[11px] text-text-muted font-inter">4.9 on Google (169 reviews)</span>
                  </div>
                </div>
              </div>

              {/* Atmospheric orange glow behind card */}
              <div className="absolute -top-4 -right-4 w-36 h-36 bg-accent/15 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-36 h-36 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* CLASSES PREVIEW */}
      <section className="section-pad">
        <div className="container-max">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle subtitle={t.classes.subtitle}>{t.classes.title}</SectionTitle>
            <Link to="/classes">
              <Button variant="ghost" size="sm">{t.common.viewAll} →</Button>
            </Link>
          </div>

          <div ref={classesGridRef} className="grid md:grid-cols-3 gap-6">
            {[
              {
                type: t.classes.filterAerobics,
                icon: '🏃',
                image: gymImages.classes.aerobics,
                desc: 'High-energy group sessions for all levels.',
                days: 'Mon–Fri & Sun',
                badge: 'orange' as const,
              },
              {
                type: t.classes.filterPersonal,
                icon: '💪',
                image: gymImages.classes['personal-training'],
                desc: 'One-on-one sessions with certified trainers.',
                days: 'Mon–Fri',
                badge: 'muted' as const,
              },
              {
                type: t.classes.filterBootCamp,
                icon: '⚡',
                image: gymImages.classes['boot-camp'],
                desc: 'Signature outdoor Boot Camp at 8:00 AM.',
                days: 'Saturday',
                badge: 'green' as const,
              },
            ].map((cls) => (
              <Card key={cls.type} hover className="overflow-hidden flex flex-col justify-between p-6">
                <div>
                  <div className="relative h-44 -mx-6 -mt-6 mb-5 overflow-hidden">
                    <img
                      src={cls.image}
                      alt={cls.type}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <Badge variant={cls.badge}>{cls.days}</Badge>
                    </div>
                  </div>
                  <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-2">{cls.type}</h3>
                  <p className="text-text-muted text-body-sm font-inter mb-4">{cls.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border-subtle/50">
                  <span className="text-text-muted text-xs font-inter uppercase tracking-wider">{cls.days}</span>
                  <Link to="/classes" className="text-accent text-body-sm font-inter font-medium hover:underline">
                    {t.common.learnMore} →
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* SATURDAY BOOT CAMP HIGHLIGHT */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <Card accent className="p-8 md:p-12 relative overflow-hidden animate-pulse-accent">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="green" dot className="mb-4">SATURDAY ONLY</Badge>
                <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-4">
                  {t.classes.bootCamp.title}
                </h2>
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-barlow font-bold text-metric-numeral text-accent leading-none">8:00</span>
                  <span className="font-barlow font-bold text-headline-md text-text-muted">AM</span>
                </div>
                <p className="text-text-muted text-body-lg font-inter mb-6">
                  {t.classes.bootCamp.description}
                </p>
                <Button
                  variant="pill"
                  size="lg"
                  onClick={() => setReservedBootCamp(true)}
                  disabled={reservedBootCamp}
                  className={reservedBootCamp ? 'bg-emerald hover:bg-emerald' : ''}
                >
                  {reservedBootCamp ? (
                    <span className="flex items-center gap-2">
                      <CheckIcon /> {t.classes.classCard.reserved}
                    </span>
                  ) : t.classes.bootCamp.cta}
                </Button>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] rounded-xl overflow-hidden border border-accent/30 relative shadow-[0_20px_40px_-12px_rgba(0,0,0,0.8)]">
                  <img
                    src={gymImages.bootCamp}
                    alt="Saturday Boot Camp 8:00 AM"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-canvas/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-barlow font-bold text-headline-md text-accent">SAT</span>
                      <span className="font-barlow font-bold text-headline-md text-text-primary">8:00 AM</span>
                    </div>
                    <Badge variant="orange">OUTDOOR</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* MEMBERSHIP TEASER */}
      <section className="section-pad">
        <div className="container-max text-center">
          <SectionTitle align="center" className="mb-4">
            {t.membership.title}
          </SectionTitle>
          <p className="text-text-muted text-body-lg font-inter max-w-xl mx-auto mb-10">
            {t.membership.subtitle}
          </p>

          <div ref={plansGridRef} className="grid md:grid-cols-3 gap-6 mb-10">
            {[
              { name: t.membership.plans.basic.name, price: t.membership.plans.basic.price, features: t.membership.plans.basic.features, featured: false },
              { name: t.membership.plans.barbell.name, price: t.membership.plans.barbell.price, features: t.membership.plans.barbell.features, featured: true },
              { name: t.membership.plans.elite.name, price: t.membership.plans.elite.price, features: t.membership.plans.elite.features, featured: false },
            ].map((plan) => (
              <div key={plan.name} className="relative">
                {plan.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20">
                    <Badge variant="orange" className="bg-canvas shadow-md">{t.membership.mostPopular}</Badge>
                  </div>
                )}
                <Card hover accent={plan.featured} className="p-6 pt-8 h-full">
                  <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-3">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="font-barlow font-bold text-metric-numeral text-accent">{plan.price}</span>
                    <span className="text-text-muted text-body-default font-inter">{t.membership.perMonth}</span>
                  </div>
                  <ul className="space-y-2 mb-6 text-left">
                    {plan.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-2 text-text-muted text-body-sm font-inter">
                        <CheckIcon /> {f}
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            ))}
          </div>

          <Link to="/membership">
            <Button variant="pill" size="lg">{t.nav.joinNow}</Button>
          </Link>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <div className="flex items-end justify-between mb-10">
            <SectionTitle>{t.reviews.title}</SectionTitle>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
              </div>
              <span className="font-barlow font-bold text-headline-md text-accent">{t.reviews.rating}</span>
              <span className="text-text-muted text-body-sm font-inter">/ {t.reviews.totalReviews} {t.reviews.googleReviews}</span>
            </div>
          </div>

          <div ref={reviewsGridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.reviews.items.map((review, i) => (
              <Card key={i} hover className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex gap-0.5">
                      {[...Array(review.rating)].map((_, j) => <StarIcon key={j} />)}
                    </div>
                    {'time' in review && review.time && (
                      <span className="text-xs text-text-muted font-inter">{review.time}</span>
                    )}
                  </div>
                  <p className="text-text-muted text-body-default font-inter italic mb-6">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-border-subtle/50">
                  <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center flex-shrink-0">
                    <span className="text-accent font-barlow font-bold text-base">{review.name[0]}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-text-primary font-inter font-semibold text-body-sm">{review.name}</span>
                      {'badge' in review && review.badge && (
                        <span className="text-[10px] uppercase font-barlow tracking-wider px-1.5 py-0.5 rounded bg-surface-high text-accent border border-accent/20">
                          {review.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-text-muted font-inter flex items-center gap-1">
                      Google Review
                    </span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="section-pad">
        <div className="container-max">
          <SectionTitle subtitle={t.about.address} className="mb-8">{t.visit.title}</SectionTitle>

          {/* Facility Preview & Map Location */}
          <div className="relative aspect-video max-h-96 rounded-2xl overflow-hidden border border-border-subtle group shadow-xl mb-8 bg-surface-low">
            <img
              src={gymImages.realIramisGym}
              alt="Iramis Gym location at 2711 NW 17th Ave, Miami, FL"
              className="w-full h-full object-cover contrast-[1.05] brightness-[0.72] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <div className="w-14 h-14 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center mb-3 shadow-[0_0_24px_rgba(255,90,31,0.45)]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
              </div>
              <p className="font-barlow font-bold uppercase text-text-primary text-lg tracking-wider drop-shadow">
                2711 NW 17th Ave, Miami, FL 33142
              </p>
              <p className="text-text-muted text-xs font-inter mt-0.5 drop-shadow">
                Aerobics · Personal Training · Saturday Boot Camp 8:00 AM · Closes 10:30 PM
              </p>
              <a
                href="https://maps.google.com/?q=2711+NW+17th+Ave+Miami+FL+33142"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase tracking-wider text-accent bg-canvas/85 backdrop-blur-sm border border-accent/30 px-4 py-2 rounded-full hover:bg-accent hover:text-white transition-all shadow-md"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/visit">
              <Button variant="pill" size="lg">{t.visit.form.submit}</Button>
            </Link>
            <a href="tel:+17862912118">
              <Button variant="secondary" size="lg">+1 786-291-2118</Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

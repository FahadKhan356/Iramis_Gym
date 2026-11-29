import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/Flip';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { classesData } from '../data/mockData';
import { gymImages } from '../data/gymImages';
import { dur, ease, prefersReducedMotion } from '../motion/tokens';

gsap.registerPlugin(Flip);

type DayFilter = 'all' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';
type TypeFilter = 'all' | 'aerobics' | 'personal-training' | 'boot-camp';

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FF5A1F" strokeWidth="2.5">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export const Classes: React.FC = () => {
  const { t } = useI18n();
  const [dayFilter, setDayFilter] = useState<DayFilter>('all');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [reservedIds, setReservedIds] = useState<Set<string>>(new Set());
  const gridRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const captureFlipState = () => {
    if (gridRef.current && !prefersReducedMotion()) {
      flipStateRef.current = Flip.getState(gridRef.current.querySelectorAll('.class-card-item'));
    }
  };

  useLayoutEffect(() => {
    if (!flipStateRef.current) return;
    Flip.from(flipStateRef.current, {
      duration: dur.base,
      ease: ease.out,
      stagger: 0.04,
      scale: true,
      onEnter: (elements) => gsap.fromTo(elements, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: dur.fast }),
      onLeave: (elements) => gsap.to(elements, { opacity: 0, scale: 0.92, duration: dur.fast }),
    });
    flipStateRef.current = null;
  }, [dayFilter, typeFilter]);

  const days: { key: DayFilter; label: string }[] = [
    { key: 'all', label: t.classes.filterAll },
    { key: 'mon', label: t.classes.days.mon },
    { key: 'tue', label: t.classes.days.tue },
    { key: 'wed', label: t.classes.days.wed },
    { key: 'thu', label: t.classes.days.thu },
    { key: 'fri', label: t.classes.days.fri },
    { key: 'sat', label: t.classes.days.sat },
    { key: 'sun', label: t.classes.days.sun },
  ];

  const types: { key: TypeFilter; label: string }[] = [
    { key: 'all', label: t.classes.filterAll },
    { key: 'aerobics', label: t.classes.filterAerobics },
    { key: 'personal-training', label: t.classes.filterPersonal },
    { key: 'boot-camp', label: t.classes.filterBootCamp },
  ];

  const filtered = classesData.filter(cls => {
    const matchDay = dayFilter === 'all' || cls.day === dayFilter;
    const matchType = typeFilter === 'all' || cls.type === typeFilter;
    return matchDay && matchType;
  });

  const handleReserve = (id: string) => {
    setReservedIds(prev => new Set([...prev, id]));
  };

  const typeColor = (type: string) => {
    if (type === 'aerobics') return 'orange';
    if (type === 'boot-camp') return 'green';
    return 'muted';
  };

  return (
    <div className="bg-canvas pt-24">
      {/* Hero */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <SectionTitle subtitle={t.classes.subtitle}>{t.classes.title}</SectionTitle>
          <p className="text-text-muted text-body-lg font-inter mt-4 max-w-xl">
            Aerobics, Personal Training, and Saturday Boot Camp — something for every level.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 z-30 bg-canvas/95 backdrop-blur-md border-b border-border-subtle py-4">
        <div className="container-max">
          <div className="flex flex-wrap gap-3 mb-3">
            {days.map(d => (
              <button
                key={d.key}
                onClick={() => { captureFlipState(); setDayFilter(d.key); }}
                className={`px-4 py-2 rounded-full text-body-sm font-inter font-medium transition-all duration-150 ${
                  dayFilter === d.key
                    ? 'bg-accent text-text-primary'
                    : 'bg-surface-low border border-border-subtle text-text-muted hover:border-accent hover:text-text-primary'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {types.map(tp => (
              <button
                key={tp.key}
                onClick={() => { captureFlipState(); setTypeFilter(tp.key); }}
                className={`px-4 py-2 rounded-full text-body-sm font-inter font-medium transition-all duration-150 ${
                  typeFilter === tp.key
                    ? 'bg-accent text-text-primary'
                    : 'bg-surface-low border border-border-subtle text-text-muted hover:border-accent hover:text-text-primary'
                }`}
              >
                {tp.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Class Grid */}
      <section className="section-pad">
        <div className="container-max">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <div className="w-16 h-16 rounded-full bg-surface-low border border-border-subtle flex items-center justify-center mx-auto mb-4">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#A8ACB3" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <p className="font-barlow font-bold uppercase text-headline-sm text-text-muted">No classes found</p>
              <button onClick={() => { setDayFilter('all'); setTypeFilter('all'); }} className="mt-4 text-accent text-body-sm font-inter hover:underline">
                Clear filters
              </button>
            </div>
          ) : (
            <div ref={gridRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(cls => {
                const isReserved = reservedIds.has(cls.id);
                const isFeatured = cls.isFeatured;
                return (
                  <div key={cls.id} className="class-card-item relative">
                    {isFeatured && (
                      <div className="absolute -top-3.5 left-6 z-20">
                        <Badge variant="orange" className="bg-canvas shadow-md">FEATURED</Badge>
                      </div>
                    )}
                    <Card
                      accent={isFeatured}
                      hover
                      className={`p-6 h-full flex flex-col justify-between overflow-hidden ${isFeatured ? 'animate-pulse-accent pt-7' : ''}`}
                    >
                      <div>
                        {/* Class visual thumbnail */}
                        <div className="relative h-36 -mx-6 -mt-6 mb-4 overflow-hidden">
                          <img
                            src={gymImages.classes[cls.type]}
                            alt={cls.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                          <div className="absolute top-3 left-3">
                            <Badge variant={typeColor(cls.type) as 'orange' | 'green' | 'muted'}>
                              {cls.type === 'aerobics' ? t.classes.filterAerobics
                                : cls.type === 'boot-camp' ? t.classes.filterBootCamp
                                : t.classes.filterPersonal}
                            </Badge>
                          </div>
                          <div className="absolute top-3 right-3 bg-canvas/85 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-xs font-inter font-medium text-text-primary border border-border-subtle shadow">
                            {cls.duration}
                          </div>
                        </div>

                        {/* Name */}
                        <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-3">
                          {cls.name}
                        </h3>

                        {/* Details */}
                        <div className="space-y-2 mb-5 border-t border-border-subtle pt-4">
                          {[
                            { label: t.classes.classCard.time, value: cls.time },
                            { label: t.classes.classCard.trainer, value: cls.trainer },
                            { label: t.classes.classCard.spots, value: `${cls.spots} spots` },
                          ].map(row => (
                            <div key={row.label} className="flex items-center justify-between text-body-sm font-inter">
                              <span className="text-text-muted">{row.label}</span>
                              <span className={`text-text-primary font-medium ${row.value === '[TRAINER NAME]' ? 'italic text-text-muted' : ''}`}>
                                {row.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* CTA */}
                      <Button
                        variant={isReserved ? 'ghost' : 'primary'}
                        size="sm"
                        className={`w-full mt-2 ${isReserved ? 'bg-emerald/20 text-emerald border-emerald/30 hover:bg-emerald/20' : ''}`}
                        onClick={() => handleReserve(cls.id)}
                        disabled={isReserved}
                      >
                        {isReserved ? (
                          <span className="flex items-center gap-2 justify-center">
                            <CheckIcon /> {t.classes.classCard.reserved}
                          </span>
                        ) : t.classes.classCard.reserve}
                      </Button>
                    </Card>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Boot Camp CTA */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <Card accent className="p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="green" dot className="mb-4">SATURDAY ONLY</Badge>
                <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-4">
                  {t.classes.bootCamp.title}
                </h2>
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="font-barlow font-bold text-metric-numeral text-accent leading-none">8:00</span>
                  <span className="font-barlow font-bold text-headline-md text-text-muted">AM · SAT</span>
                </div>
                <p className="text-text-muted text-body-lg font-inter mb-6">{t.classes.bootCamp.description}</p>
                <Button
                  variant="pill"
                  size="lg"
                  onClick={() => handleReserve('11')}
                  disabled={reservedIds.has('11')}
                  className={reservedIds.has('11') ? 'bg-emerald hover:bg-emerald' : ''}
                >
                  {reservedIds.has('11') ? (
                    <span className="flex items-center gap-2"><CheckIcon /> {t.classes.classCard.reserved}</span>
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
                    <Badge variant="orange">OUTDOOR MIAMI</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

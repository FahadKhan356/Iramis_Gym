import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';
import { SectionTitle } from '../components/SectionTitle';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { gymImages } from '../data/gymImages';
import { useParallax } from '../motion/useParallax';
import { useStagger } from '../motion/useStagger';

const facilityFeatures = [
  { icon: '🏋️', title: 'Free Weights Area', desc: 'Full rack of dumbbells, barbells, and Olympic plates.' },
  { icon: '🔄', title: 'Cardio Zone', desc: 'Treadmills, bikes, ellipticals, and rowers.' },
  { icon: '👥', title: 'Group Class Studio', desc: 'Dedicated mirrored studio for aerobics sessions.' },
  { icon: '🧘', title: 'Stretching Area', desc: 'Open mat space with foam rollers and bands.' },
  { icon: '🚿', title: 'Locker Rooms', desc: 'Clean locker rooms with showers and storage.' },
  { icon: '📶', title: 'Free WiFi', desc: 'High-speed internet throughout the facility.' },
];

export const Gym: React.FC = () => {
  const { t } = useI18n();
  const heroImgRef = useParallax<HTMLImageElement>({ speed: 0.25 });
  const equipRef = useStagger<HTMLDivElement>({ stagger: 0.08 });
  const spaceRef = useStagger<HTMLDivElement>({ stagger: 0.08 });

  return (
    <div className="bg-canvas pt-24">
      {/* Hero */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionTitle subtitle={t.gym.subtitle}>{t.gym.title}</SectionTitle>
              <p className="text-text-muted text-body-lg font-inter mt-6 mb-8">
                A serious training environment built for serious athletes — and everyone working to become one.
                Warehouse-style layout. Industrial equipment. Zero pretense.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/visit">
                  <Button variant="pill" size="lg">{t.gym.tourCta}</Button>
                </Link>
                <Link to="/membership">
                  <Button variant="secondary" size="lg">{t.nav.joinNow}</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] bg-surface-low rounded-2xl border border-accent/30 overflow-hidden relative shadow-[0_24px_48px_-12px_rgba(0,0,0,0.85)]">
                <img
                  ref={heroImgRef}
                  src={gymImages.realIramisGym}
                  alt="Iramis Gym real Miami training floor"
                  className="w-full h-[120%] -top-[10%] object-cover contrast-[1.08] brightness-[0.88] saturate-[1.1] will-change-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/25 to-transparent" />
                <div className="absolute top-4 left-4">
                  <Badge variant="orange" className="bg-canvas/85 backdrop-blur-md shadow">
                    ORIGINAL MIAMI IRON
                  </Badge>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-text-primary text-body-sm font-inter font-semibold">Iramis Gym Miami</p>
                    <p className="text-accent text-label-caps font-barlow font-bold uppercase tracking-widest mt-0.5">
                      2711 NW 17TH AVE · MIAMI, FL
                    </p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-28 h-28 bg-accent/15 rounded-full blur-2xl pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="bg-accent/10 border-y border-accent/20">
        <div className="container-max py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: '4.9★', label: 'Google Rating' },
              { num: '169+', label: 'Happy Members' },
              { num: '8AM', label: 'Saturday Boot Camp' },
              { num: '10:30PM', label: 'Daily Close' },
            ].map(s => (
              <div key={s.label}>
                <div className="font-barlow font-bold text-headline-md text-accent">{s.num}</div>
                <div className="text-text-muted text-body-sm font-inter uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Equipment */}
      <section className="section-pad">
        <div className="container-max">
          <SectionTitle subtitle="State-of-the-Art" className="mb-10">
            {t.gym.equipmentTitle}
          </SectionTitle>
          <div ref={equipRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.gym.highlights.map((item, i) => (
              <Card key={i} hover className="p-6">
                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                  <svg width="20" height="20" viewBox="0 0 22 22" fill="none">
                    <rect x="1" y="8.5" width="3" height="5" rx="1" fill="#FF5A1F"/>
                    <rect x="18" y="8.5" width="3" height="5" rx="1" fill="#FF5A1F"/>
                    <rect x="4" y="6.5" width="2.5" height="9" rx="1" fill="#FF5A1F"/>
                    <rect x="15.5" y="6.5" width="2.5" height="9" rx="1" fill="#FF5A1F"/>
                    <rect x="6.5" y="10" width="9" height="2" rx="1" fill="#FF5A1F"/>
                  </svg>
                </div>
                <p className="text-text-muted text-body-default font-inter italic">{item}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facility Features */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max">
          <SectionTitle subtitle="Everything You Need" className="mb-10">
            {t.gym.galleryTitle}
          </SectionTitle>
          <div ref={spaceRef} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilityFeatures.map(f => (
              <Card key={f.title} hover className="p-6">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="font-barlow font-bold uppercase text-headline-sm text-text-primary mb-2">{f.title}</h3>
                <p className="text-text-muted text-body-default font-inter">{f.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Photo Gallery with Real Iramis Gym & Facility Spaces */}
      <section className="section-pad">
        <div className="container-max">
          <SectionTitle subtitle="Warehouse Iron & Community" className="mb-10">THE SPACE</SectionTitle>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {gymImages.facilities.map((facility, i) => (
              <div
                key={i}
                className={`group relative rounded-xl border border-border-subtle overflow-hidden shadow-lg bg-surface-low transition-all duration-300 hover:border-accent/50 ${
                  i === 0 ? 'sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={facility.img}
                  alt={facility.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108 contrast-[1.05] brightness-[0.88]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/90 via-canvas/25 to-transparent pointer-events-none" />
                <div className="absolute top-3 left-3">
                  {i === 0 && (
                    <Badge variant="orange" className="bg-canvas/85 backdrop-blur-md shadow">
                      AUTHENTIC IRAMIS GYM
                    </Badge>
                  )}
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <p className="font-barlow font-bold uppercase text-text-primary text-sm sm:text-base tracking-wider drop-shadow">
                    {facility.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-surface-lowest">
        <div className="container-max text-center">
          <Badge variant="orange" className="mb-6">COME SEE FOR YOURSELF</Badge>
          <h2 className="font-barlow font-bold uppercase text-headline-lg text-text-primary mb-4">
            SCHEDULE A FREE TOUR
          </h2>
          <p className="text-text-muted text-body-lg font-inter max-w-lg mx-auto mb-8">
            See the facility, meet the trainers, and decide if Iramis Gym is the right fit for you.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/visit">
              <Button variant="pill" size="lg">{t.gym.tourCta}</Button>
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

'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, Phone } from 'lucide-react';
import Header from '../layout/Header';
import Footer from '../layout/Footer';
import ContactFormModal from '../forms/contactform';
import PrivacyPolicy from '../forms/PrivacyPolicy';
import ScrollToTop from '../ui/ScrollToTop';
import Button from '../ui/Button';
import { SectionLabel } from '../ui/Stripes';
import { getServiceImage, services } from '../utils/servicesConfig';
import { useScrollAnimation } from '../utils/useScrollAnimation';
import { trackReservationButtonClick } from '../utils/gtm';

type ServicePageLayoutProps = {
  /** Key of the service in `services`. */
  slug: string;
  /** The page's H1 text. */
  title: string;
  /** Argument for `trackReservationButtonClick`. */
  trackingId: string;
  /** Alt text of the intro photo. */
  imageAlt: string;
  children: ReactNode;
};

const PHONE_DISPLAY = '+370 618 81791';
const PHONE_HREF = 'tel:+37061881791';

/** The three services that follow `slug` in `services`, wrapping around. */
function getOtherServices(slug: string) {
  const index = services.findIndex((service) => service.slug === slug);
  return [1, 2, 3]
    .map((offset) => services[(index + offset + services.length) % services.length])
    .filter((service) => service.slug !== slug);
}

/** Shared layout for the service detail pages under /paslaugos. */
export default function ServicePageLayout({
  slug,
  title,
  trackingId,
  imageAlt,
  children,
}: ServicePageLayoutProps) {
  const containerRef = useScrollAnimation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const service = services.find((item) => item.slug === slug);
  const otherServices = getOtherServices(slug);

  const handleContactClick = () => {
    trackReservationButtonClick(trackingId);
    setIsModalOpen(true);
  };

  return (
    <>
      <Header />
      <main
        className="overflow-x-clip bg-surface px-4 pb-20 pt-28 sm:pt-32"
        ref={containerRef as React.RefObject<HTMLElement>}
      >
        <div className="mx-auto max-w-6xl">
          <Link
            href="/paslaugos"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-md transition-shadow duration-300 hover:shadow-lg"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Visos paslaugos
          </Link>

          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
            <div>
              <SectionLabel>Paslaugos</SectionLabel>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
                {title}
              </h1>
              {service && (
                <p className="mt-4 text-lg leading-relaxed text-gray-600">{service.summary}</p>
              )}
              <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
                <Button size="lg" onClick={handleContactClick}>
                  Susisiekite
                </Button>
                <Button href={PHONE_HREF} variant="outline" size="lg">
                  <Phone size={18} aria-hidden="true" />
                  {PHONE_DISPLAY}
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={getServiceImage(slug)}
                alt={imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
            <article className="space-y-8 rounded-3xl bg-white p-6 text-gray-700 shadow-md sm:p-10">
              {children}
              {service && (
                <p className="flex items-start gap-3 border-t border-gray-200 pt-6 text-base leading-relaxed text-gray-600">
                  <MapPin size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                  {service.areaNote}
                </p>
              )}
            </article>

            <div className="flex flex-col gap-3 sm:flex-row lg:hidden">
              <Button size="lg" className="w-full sm:flex-1" onClick={handleContactClick}>
                Susisiekite
              </Button>
              <Button href={PHONE_HREF} variant="outline" size="lg" className="w-full sm:flex-1">
                <Phone size={18} aria-hidden="true" className="text-accent" />
                {PHONE_DISPLAY}
              </Button>
            </div>

            <aside className="hidden space-y-4 lg:sticky lg:top-28 lg:block">
              <div className="rounded-3xl bg-ink p-7 text-white">
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <a href={PHONE_HREF} className="font-semibold hover:text-accent">
                      {PHONE_DISPLAY}
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <Clock size={18} aria-hidden="true" />
                    </span>
                    <span>09:00–18:00</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10">
                      <MapPin size={18} aria-hidden="true" />
                    </span>
                    <span>Jaunystės g. 11A, Vaidotai, Vilnius</span>
                  </li>
                </ul>
                <Button className="mt-6 w-full" onClick={handleContactClick}>
                  Susisiekite
                </Button>
              </div>
            </aside>
          </div>

          {otherServices.length > 0 && (
            <section className="mt-16">
              <SectionLabel>Kitos paslaugos</SectionLabel>
              <div className="-mx-4 mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:p-0">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={other.href}
                    className="group block w-[82%] shrink-0 snap-start rounded-3xl bg-white p-3 shadow-md transition-shadow duration-300 hover:shadow-lg sm:w-[46%] lg:w-auto"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                      <Image
                        src={other.image}
                        alt={other.title}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 360px"
                        className="object-cover transition-[scale] duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="px-2 pb-2 pt-4">
                      <h3 className="text-xl font-semibold text-ink">{other.title}</h3>
                      <p className="mt-1 text-sm text-gray-600">{other.summary}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
        <PrivacyPolicy />
      </main>
      <Footer />
      <ContactFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <ScrollToTop />
    </>
  );
}

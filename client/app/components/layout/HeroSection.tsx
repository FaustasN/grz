'use client';

import { useState } from 'react';
import { Phone, MapPin, Calendar } from 'lucide-react';
import Image from 'next/image';
import ReservationModal from '../forms/ReservationModal';
import Button, { buttonClass } from '../ui/Button';
import { SectionLabel } from '../ui/Stripes';
import { trackReservationButtonClick } from '../utils/gtm';

const pillLink = buttonClass('light', 'lg', 'w-full sm:w-auto');

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleReservationClick = () => {
    trackReservationButtonClick('hero_section');
    setIsModalOpen(true);
  };

  return (
    <section className="bg-white px-3 pt-24 sm:px-4 sm:pt-28">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink">
        <div className="absolute inset-0">
          <Image
            src="/herofoto.webp"
            alt="autovaldika serviso fonas"
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1280px) 1280px, 100vw"
          />
        </div>
        <div className="absolute inset-0 bg-ink/70 lg:bg-transparent lg:bg-linear-to-r lg:from-ink lg:via-ink/85 lg:to-ink/30" />

        <div className="relative z-10">
          <div className="max-w-3xl px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <SectionLabel tone="light">Vaidotai · Vilnius</SectionLabel>

            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Autoservisas Vaidotuose – profesionalus automobilių remontas ir diagnostika
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">
              Greitas, kokybiškas ir patikimas aptarnavimas kiekvienam klientui
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Button size="lg" onClick={handleReservationClick} className="w-full sm:w-auto">
                <Calendar size={20} aria-hidden="true" />
                Rezervuoti laiką
              </Button>

              <a href="tel:+37061881791" className={pillLink}>
                <Phone size={18} aria-hidden="true" className="text-accent" />
                +370 618 81791
              </a>

              <a
                href="https://share.google/1HxNdD3qtbCYpSjGW"
                target="_blank"
                rel="noopener noreferrer"
                className={pillLink}
              >
                <MapPin size={18} aria-hidden="true" className="text-accent" />
                Kaip mus rasti
              </a>
            </div>

            <p className="mt-8 text-sm leading-relaxed text-white/70">
              Darbo laikas 09:00–18:00{' '}
              <span aria-hidden="true">·</span>{' '}
              Jaunystės g. 11A, Vaidotai, Vilnius
            </p>
          </div>
        </div>
      </div>

      <ReservationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}

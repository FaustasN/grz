'use client';

import { Image as ImageIcon } from 'lucide-react';
import ServicesShowcase from '../services/ServicesShowcase';
import Button from '../ui/Button';
import { SectionLabel } from '../ui/Stripes';
import { useScrollAnimation } from '../utils/useScrollAnimation';

export default function ServicesSection() {
  const containerRef = useScrollAnimation();
  return (
    <section
      className="overflow-x-clip bg-surface px-4 py-16 sm:py-20 md:py-24"
      ref={containerRef as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto max-w-6xl">
        <div className="scroll-animate mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <SectionLabel>Paslaugos</SectionLabel>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
              Teikiamos paslaugos
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
              Pilnas spektras teikiamų paslaugų jūsų automobiliui
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/galerija" variant="outline">
              <ImageIcon size={18} aria-hidden="true" />
              Darbų galerija
            </Button>
            <Button href="/paslaugos" variant="dark">
              Visos paslaugos
            </Button>
          </div>
        </div>

        <ServicesShowcase />
      </div>
    </section>
  );
}

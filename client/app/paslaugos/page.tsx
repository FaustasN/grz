'use client';

import { Phone } from 'lucide-react';
import { useScrollAnimation } from '../components/utils/useScrollAnimation';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ServicesShowcase from '../components/services/ServicesShowcase';
import Button from '../components/ui/Button';
import { SectionLabel } from '../components/ui/Stripes';
import ScrollToTop from '../components/ui/ScrollToTop';
import PrivacyPolicy from '../components/forms/PrivacyPolicy';
import { breadcrumbJsonLd } from '../lib/seo';

export default function ServicesPage() {
  const containerRef = useScrollAnimation();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Pradžia", path: "/" },
              { name: "Paslaugos", path: "/paslaugos" },
            ])
          ).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main
        className="overflow-x-clip bg-surface px-4 pb-20 pt-32 sm:pt-40"
        ref={containerRef as React.RefObject<HTMLElement>}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="scroll-animate mb-10 sm:mb-14">
            <SectionLabel>Paslaugos</SectionLabel>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-[1.03] tracking-tight text-ink sm:text-5xl md:text-6xl">
              Autovaldika autoserviso paslaugos Vaidotuose
            </h1>
          </div>

          <ServicesShowcase />

          <div className="scroll-animate mt-14 flex flex-col gap-5 rounded-3xl bg-ink p-8 sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:p-12">
            <p className="font-display text-2xl font-semibold leading-tight text-white sm:text-3xl">
              Trūksta paslaugų? Susisiekite su mumis
            </p>
            <Button href="tel:+37061881791" size="lg" className="w-full sm:w-auto">
              <Phone size={20} aria-hidden="true" />
              +370 618 81791
            </Button>
          </div>
        </div>
        <PrivacyPolicy />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

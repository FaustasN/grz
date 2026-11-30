'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { services } from '../utils/servicesConfig';

const pad = (value: number) => String(value).padStart(2, '0');
const total = services.length;
const CARD_GAP = 16; // matches gap-4 in the carousel

/**
 * Services presentation.
 * Desktop (lg+): an index list on the left; hovering or focusing a row
 * cross-fades the photo in a sticky panel on the right.
 * Mobile / tablet: a swipeable snap carousel with a progress line.
 * Every row and card is a plain link, so it works without hover and for keyboards.
 */
export default function ServicesShowcase() {
  return (
    <>
      <DesktopIndex />
      <MobileCarousel />
    </>
  );
}

function DesktopIndex() {
  const [active, setActive] = useState(0);

  return (
    <div className="hidden lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] lg:gap-16">
      <ol className="flex flex-col gap-1.5">
        {services.map((service, index) => {
          const isActive = index === active;
          return (
            <li key={service.slug}>
              <Link
                href={service.href}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={`group flex items-center gap-5 rounded-2xl px-5 py-4 transition-[background-color,box-shadow] duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive ? 'bg-white shadow-lg' : 'hover:bg-white/60'
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold tabular-nums transition-colors duration-300 ${
                    isActive ? 'bg-accent text-ink' : 'bg-ink/5 text-gray-600'
                  }`}
                >
                  {pad(index + 1)}
                </span>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`text-2xl font-semibold leading-tight transition-colors duration-300 xl:text-[1.75rem] ${
                      isActive ? 'text-ink' : 'text-ink/70'
                    }`}
                  >
                    {service.title}
                  </h3>
                  <span
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <span className="overflow-hidden">
                      <span className="block pt-1.5 text-base leading-relaxed text-gray-600">
                        {service.summary}
                      </span>
                    </span>
                  </span>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-[background-color,opacity] duration-300 ${
                    isActive ? 'bg-ink text-white opacity-100' : 'opacity-0'
                  }`}
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="relative">
        <div className="sticky top-28 aspect-[3/2] w-full overflow-hidden rounded-3xl bg-ink shadow-xl">
          {services.map((service, index) => (
            <Image
              key={service.slug}
              src={service.image}
              alt={service.title}
              fill
              sizes="(min-width: 1024px) 40vw, 1px"
              className={`object-cover transition-[opacity,scale] duration-700 ease-out ${
                index === active ? 'scale-100 opacity-100' : 'scale-[1.04] opacity-0'
              }`}
            />
          ))}
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t from-ink/75 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3">
            <p className="min-w-0 truncate rounded-full bg-white/90 px-4 py-2 font-display text-lg font-semibold text-ink backdrop-blur">
              {services[active].title}
            </p>
            <p className="shrink-0 rounded-full bg-ink/60 px-3 py-1.5 text-sm tabular-nums text-white backdrop-blur">
              {pad(active + 1)} / {pad(total)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileCarousel() {
  const scrollerRef = useRef<HTMLUListElement | null>(null);
  const [current, setCurrent] = useState(0);

  const handleScroll = () => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector('li');
    if (!scroller || !card) return;
    const max = scroller.scrollWidth - scroller.clientWidth;
    // At the end the last cards cannot snap to the left edge, so count them as reached.
    const atEnd = scroller.scrollLeft >= max - 2;
    const index = Math.round(scroller.scrollLeft / (card.clientWidth + CARD_GAP));
    const next = atEnd ? total - 1 : Math.min(index, total - 1);
    setCurrent((previous) => (previous === next ? previous : next));
  };

  const step = (direction: 1 | -1) => {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector('li');
    if (!scroller || !card) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollBy({
      left: direction * (card.clientWidth + CARD_GAP),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  };

  const arrowClass =
    'flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors duration-200 hover:border-ink/40 aria-disabled:opacity-30 aria-disabled:hover:border-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

  return (
    <div className="lg:hidden">
      <ul
        ref={scrollerRef}
        onScroll={handleScroll}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {services.map((service, index) => (
          <li key={service.slug} className="w-[82%] shrink-0 snap-start sm:w-[46%]">
            <Link
              href={service.href}
              className="group block h-full rounded-3xl bg-white p-3 shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-ink">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 1px"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-display text-sm font-semibold tabular-nums text-ink backdrop-blur">
                  {pad(index + 1)}
                </span>
              </div>
              <div className="px-2 pb-2 pt-4">
                <h3 className="flex items-start justify-between gap-3 text-xl font-semibold leading-tight text-ink">
                  {service.title}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"
                  >
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </h3>
                <p className="mt-2 text-base leading-relaxed text-gray-600">{service.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-4">
        <div className="h-1 flex-1 overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full origin-left rounded-full bg-accent transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${(current + 1) / total})` }}
          />
        </div>
        <p className="font-display text-sm tabular-nums text-gray-600" aria-live="polite">
          {pad(current + 1)} / {pad(total)}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-disabled={current === 0}
            aria-label="Ankstesnė paslauga"
            className={arrowClass}
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-disabled={current === total - 1}
            aria-label="Kita paslauga"
            className={arrowClass}
          >
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

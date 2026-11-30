'use client';

import { SectionLabel } from '../ui/Stripes';
import { useScrollAnimation } from '../utils/useScrollAnimation';

const features = [
  {
    title: 'Patirtis',
    description:
      'Ilgametė patirtis automobilių remonto ir techninės priežiūros srityje. Nesvarbu ar tai būtų automobilio techninis gedimas ar remontas po eismo įvykio.',
  },
  {
    title: 'Profesionalumas',
    description:
      'Darbo patirtis dirbant dilerių autoservisuose, kvalifikacijos kėlimai automobilių remonto ir priežiūros srityje.',
  },
  {
    title: 'Greitis',
    description: 'Spartus ir kokybiškas aptarnavimas, neaukojant kokybės.',
  },
  {
    title: 'Universalumas',
    description:
      'Autovaldika bendradarbiauja su kitomis automobilių remonto įmonėmis, taip suteikia galimybę savo klientams sutaupyti ir atgauti savo automobilį žymiai greičiau',
  },
];

export default function AboutSection() {
  const containerRef = useScrollAnimation();

  return (
    <section
      className="bg-white px-4 py-16 sm:py-20 md:py-24"
      ref={containerRef as React.RefObject<HTMLElement>}
    >
      <div className="container mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="scroll-animate lg:sticky lg:top-32 lg:self-start">
          <SectionLabel>Apie mus</SectionLabel>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Autovaldika – avarijos rūpesčius palikite mums
          </h2>
        </div>

        <div className="divide-y divide-gray-200">
          {features.map((feature) => (
            <div key={feature.title} className="scroll-animate py-6 first:pt-0 last:pb-0">
              <h3 className="font-display text-2xl font-semibold text-ink">{feature.title}</h3>
              <p className="mt-2 max-w-prose text-base leading-relaxed text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

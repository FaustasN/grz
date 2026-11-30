'use client';

import { Phone, Mail, MapPin, Clock, LucideIcon } from 'lucide-react';

interface ContactInfo {
  icon: LucideIcon;
  label: string;
  value?: string;
  href: string | null;
}

export default function ContactSection() {
  const contactInfo: ContactInfo[] = [
    {
      icon: Phone,
      label: 'Telefonas',
      value: '+370 618 81791',
      href: 'tel:+370 618 81791'
    },
    {
      icon: Mail,
      label: 'El. paštas',
      value: 'autovaldika@gmail.com',
      href: 'mailto:autovaldika@gmail.com'
    },
    {
      icon: MapPin,
      label: 'Adresas',
      value: 'Jaunystės g. 11A, LT-02236 Vilnius ',
      href: 'https://maps.app.goo.gl/MfJG2W5B3ZYPL31B6'
    },
    {
      icon: Clock,
      label: 'Darbo laikas',
      value: 'Pr-Sekm: 09:00-18:00',
      href: null
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 bg-white scroll-mt-32 sm:scroll-mt-60">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-10 sm:mb-14">
          <h2 className="text-4xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-5xl">
            Kontaktai
          </h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg">
            Susisiekite su mumis telefonu arba atvykite į mūsų servisą. Pas mus patogu atvykti iš Pagirių, Baltosios Vokės, Trakų Vokės ir Panerių.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12">
          <div className="space-y-4 sm:space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="group flex items-start gap-3 sm:gap-4 rounded-2xl bg-surface p-5 sm:p-6 transition-colors duration-300 hover:bg-gray-100"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-white text-brand shadow-md sm:h-12 sm:w-12">
                  <info.icon size={20} className="text-brand sm:h-6 sm:w-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs sm:text-sm text-gray-500 mb-1">{info.label}</div>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-base sm:text-lg font-semibold text-gray-800 hover:text-gray-600 transition-colors break-words"
                      target={info.icon === MapPin ? '_blank' : undefined}
                      rel={info.icon === MapPin ? 'noopener noreferrer' : undefined}
                    >
                      {info.value}
                    </a>
                  ) : (
                    <div className="text-base sm:text-lg font-semibold text-gray-800 break-words">
                      {info.value}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-3xl overflow-hidden shadow-xl h-[300px] sm:h-[400px] lg:h-auto lg:min-h-[500px]">
            <iframe
              src="https://www.google.com/maps?q=Jaunyst%C4%97s+g.+11A%2C+Vilnius+LT-02236&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
              title="Autovaldika vieta žemėlapyje"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
